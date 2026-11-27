ALTER TABLE "service_requests" ADD COLUMN "service_id" uuid;--> statement-breakpoint
ALTER TABLE "service_requests" ADD COLUMN "preferred_date" date;--> statement-breakpoint
ALTER TABLE "service_requests" ADD CONSTRAINT "service_requests_service_id_artisan_services_id_fk" FOREIGN KEY ("service_id") REFERENCES "public"."artisan_services"("id") ON DELETE restrict ON UPDATE no action;