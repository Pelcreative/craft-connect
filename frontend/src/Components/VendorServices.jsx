import { useEffect, useMemo, useState } from "react";
import { CircleDollarSign, Pencil, Plus, Search, Tag, Trash2, X } from "lucide-react";

import { getMyArtisanProfile } from "../api/artisans.js";
import { createService, deleteService, getMyServices, updateService } from "../api/services.js";

const emptyForm = {
  categoryId: "",
  name: "",
  description: "",
  priceNaira: "",
  durationMinutes: "",
  isActive: true,
};

function formatNaira(priceInKobo) {
  return new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 2,
  }).format(priceInKobo / 100);
}

function ServiceForm({ categories, service, isSaving, onClose, onSave }) {
  const [form, setForm] = useState(() => service ? {
    categoryId: service.categoryId,
    name: service.name,
    description: service.description ?? "",
    priceNaira: String(service.priceInKobo / 100),
    durationMinutes: service.durationMinutes ? String(service.durationMinutes) : "",
    isActive: service.isActive,
  } : { ...emptyForm, categoryId: categories[0]?.id ?? "" });

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function submit(event) {
    event.preventDefault();
    const priceInKobo = Math.round(Number(form.priceNaira) * 100);
    if (!Number.isSafeInteger(priceInKobo) || priceInKobo <= 0) return;

    onSave({
      categoryId: form.categoryId,
      name: form.name.trim(),
      description: form.description.trim() || undefined,
      priceInKobo,
      durationMinutes: form.durationMinutes ? Number(form.durationMinutes) : undefined,
      isActive: form.isActive,
    });
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm">
      <form onSubmit={submit} className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-6 flex items-start justify-between gap-4">
          <div><p className="text-xs font-bold uppercase tracking-wider text-orange-600">Service catalogue</p><h2 className="mt-1 text-xl font-bold text-slate-900">{service ? "Edit service" : "Add a service"}</h2></div>
          <button type="button" onClick={onClose} className="rounded-lg p-2 text-slate-400 hover:bg-slate-100" aria-label="Close"><X size={20} /></button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="sm:col-span-2"><span className="mb-1.5 block text-sm font-medium text-slate-700">Service name</span><input required minLength="3" maxLength="160" value={form.name} onChange={(event) => update("name", event.target.value)} placeholder="e.g. Bridal makeup" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-orange-400" /></label>
          <label className="sm:col-span-2"><span className="mb-1.5 block text-sm font-medium text-slate-700">Category</span><select required value={form.categoryId} onChange={(event) => update("categoryId", event.target.value)} className="h-11 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm outline-none focus:border-orange-400">{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></label>
          <label><span className="mb-1.5 block text-sm font-medium text-slate-700">Price (₦)</span><input required min="1" step="0.01" type="number" value={form.priceNaira} onChange={(event) => update("priceNaira", event.target.value)} placeholder="25000" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-orange-400" /></label>
          <label><span className="mb-1.5 block text-sm font-medium text-slate-700">Duration (minutes)</span><input min="1" max="10080" type="number" value={form.durationMinutes} onChange={(event) => update("durationMinutes", event.target.value)} placeholder="120" className="h-11 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-orange-400" /></label>
          <label className="sm:col-span-2"><span className="mb-1.5 block text-sm font-medium text-slate-700">Description</span><textarea maxLength="2000" rows="4" value={form.description} onChange={(event) => update("description", event.target.value)} placeholder="Describe what the customer receives." className="w-full rounded-xl border border-slate-200 p-3 text-sm outline-none focus:border-orange-400" /></label>
          <label className="sm:col-span-2 flex items-center gap-3 rounded-xl border border-slate-200 p-3 text-sm text-slate-700"><input type="checkbox" checked={form.isActive} onChange={(event) => update("isActive", event.target.checked)} /> Publish this service so customers can see it</label>
        </div>

        <div className="mt-6 flex justify-end gap-3"><button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700">Cancel</button><button disabled={isSaving || categories.length === 0} className="rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60">{isSaving ? "Saving..." : service ? "Save changes" : "Create service"}</button></div>
      </form>
    </div>
  );
}

export default function VendorServices() {
  const [services, setServices] = useState([]);
  const [categories, setCategories] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [modalService, setModalService] = useState(undefined);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadServices() {
    setIsLoading(true);
    setError("");
    try {
      const [serviceList, profile] = await Promise.all([getMyServices(), getMyArtisanProfile()]);
      setServices(serviceList);
      setCategories(profile.categories);
    } catch (loadError) {
      setError(loadError.message);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => { loadServices(); }, []);

  const categoryNames = useMemo(() => new Map(categories.map((category) => [category.id, category.name])), [categories]);
  const visibleServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return services.filter((service) => {
      const matchesCategory = selectedCategory === "all" || service.categoryId === selectedCategory;
      const text = `${service.name} ${service.description ?? ""} ${categoryNames.get(service.categoryId) ?? ""}`.toLowerCase();
      return matchesCategory && (!query || text.includes(query));
    });
  }, [categoryNames, search, selectedCategory, services]);

  async function saveService(input) {
    setIsSaving(true);
    setError("");
    try {
      const saved = modalService ? await updateService(modalService.id, input) : await createService(input);
      setServices((current) => modalService ? current.map((item) => item.id === saved.id ? saved : item) : [saved, ...current]);
      setModalService(undefined);
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setIsSaving(false);
    }
  }

  async function toggleService(service) {
    try {
      const updated = await updateService(service.id, { isActive: !service.isActive });
      setServices((current) => current.map((item) => item.id === updated.id ? updated : item));
    } catch (updateError) {
      setError(updateError.message);
    }
  }

  async function removeService(service) {
    if (!window.confirm(`Delete “${service.name}”? This cannot be undone.`)) return;
    try {
      await deleteService(service.id);
      setServices((current) => current.filter((item) => item.id !== service.id));
    } catch (deleteError) {
      setError(deleteError.message);
    }
  }

  const activeCount = services.filter((service) => service.isActive).length;
  const listedValue = services.reduce((total, service) => total + service.priceInKobo, 0);

  return (
    <section className="mx-auto w-full max-w-6xl text-slate-900">
      <header className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div className="flex items-center gap-4"><div className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-100 text-orange-600"><Tag size={26} /></div><div><h1 className="text-2xl font-bold sm:text-3xl">Your services</h1><p className="mt-1 text-sm text-slate-500">Publish the real services clients can discover and request.</p></div></div><button onClick={() => setModalService(null)} disabled={isLoading || categories.length === 0} className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-600/20 hover:bg-orange-700 disabled:opacity-60"><Plus size={18} /> Add service</button></header>
      {error && <p className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
      <div className="mb-6 grid gap-4 sm:grid-cols-3"><article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Total services</p><p className="mt-2 text-3xl font-bold">{services.length}</p></article><article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Published services</p><p className="mt-2 text-3xl font-bold text-emerald-600">{activeCount}</p></article><article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">Combined listed price</p><p className="mt-2 text-3xl font-bold">{formatNaira(listedValue)}</p></article></div>
      <div className="mb-5 flex flex-col gap-3 sm:flex-row"><label className="relative flex-1"><Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search services" className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none focus:border-orange-400" /></label><select value={selectedCategory} onChange={(event) => setSelectedCategory(event.target.value)} className="h-12 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-orange-400"><option value="all">All categories</option>{categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}</select></div>
      {isLoading ? <p className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-slate-500">Loading your services...</p> : visibleServices.length === 0 ? <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center"><CircleDollarSign className="mx-auto text-orange-500" size={36} /><h2 className="mt-4 text-lg font-bold">No services yet</h2><p className="mt-2 text-sm text-slate-500">Add your first service to begin appearing in the artisan directory.</p></div> : <div className="grid gap-4 md:grid-cols-2">{visibleServices.map((service) => <article key={service.id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"><div className="flex items-start justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-wide text-orange-600">{categoryNames.get(service.categoryId) ?? "Service"}</p><h2 className="mt-1 text-lg font-bold">{service.name}</h2></div><span className={`rounded-full px-3 py-1 text-xs font-semibold ${service.isActive ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-600"}`}>{service.isActive ? "Published" : "Hidden"}</span></div><p className="mt-3 min-h-10 text-sm leading-6 text-slate-500">{service.description || "No description added yet."}</p><div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4"><div><p className="text-lg font-bold">{formatNaira(service.priceInKobo)}</p>{service.durationMinutes && <p className="text-xs text-slate-500">{service.durationMinutes} minutes</p>}</div><div className="flex gap-2"><button onClick={() => toggleService(service)} className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700">{service.isActive ? "Hide" : "Publish"}</button><button onClick={() => setModalService(service)} className="rounded-lg border border-slate-200 p-2 text-slate-700" aria-label="Edit service"><Pencil size={16} /></button><button onClick={() => removeService(service)} className="rounded-lg border border-red-100 p-2 text-red-600" aria-label="Delete service"><Trash2 size={16} /></button></div></div></article>)}</div>}
      {modalService !== undefined && <ServiceForm categories={categories} service={modalService} isSaving={isSaving} onClose={() => setModalService(undefined)} onSave={saveService} />}
    </section>
  );
}
