import { MapPin, Clock } from "lucide-react";
import { restaurantInfo } from "@/data/restaurant";

export default function Location() {
  return (
    <section id="location" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-stone-800 mb-4">
            Visit Us
          </h2>
          <p className="text-lg text-stone-600">
            Find us in the heart of the city
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          <div className="space-y-8">
            <div className="bg-stone-50 rounded-xl p-8 shadow-md">
              <div className="flex items-start gap-4 mb-6">
                <div className="bg-amber-600 rounded-full p-3">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-serif font-semibold text-stone-800 mb-2">
                    Address
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    {restaurantInfo.address.street}
                    <br />
                    {restaurantInfo.address.city}, {restaurantInfo.address.state}{" "}
                    {restaurantInfo.address.zip}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-stone-50 rounded-xl p-8 shadow-md">
              <div className="flex items-start gap-4">
                <div className="bg-amber-600 rounded-full p-3">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-serif font-semibold text-stone-800 mb-4">
                    Opening Hours
                  </h3>
                  <div className="space-y-3">
                    {restaurantInfo.hours.map((schedule, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center border-b border-stone-200 pb-2 last:border-0"
                      >
                        <span className="font-medium text-stone-700">
                          {schedule.day}
                        </span>
                        <span className="text-stone-600">{schedule.hours}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[500px] lg:h-auto rounded-xl overflow-hidden shadow-lg">
            <iframe
              src={restaurantInfo.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Restaurant Location"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
