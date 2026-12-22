"use client";

import EditorialImage from "@/components/EditorialImage";
import { useStore } from "@/context/StoreContext";

export default function ShowroomGallery() {
  const { siteMedia } = useStore();

  return (
    <div className="grid grid-cols-1 gap-[3vw] md:grid-cols-2 lg:grid-cols-4">
      <div className="glass-surface-dark overflow-hidden rounded-3xl p-2">
        <EditorialImage
          src={siteMedia.showroomWindow}
          slotId="re-showroom-front"
          alt="Ravi Enterprises New Kaanch Ghar Exterior Showroom"
          slotLabel="/shop outside.jpeg"
          variant="dark"
          aspect="4/3"
          imgPosition="object-center"
          badgeText="Showroom Front"
          className="h-[34vh] min-h-[240px] w-full rounded-2xl"
        />
      </div>
      <div className="glass-surface-dark overflow-hidden rounded-3xl p-2">
        <EditorialImage
          src={siteMedia.showroomInterior1}
          slotId="re-showroom-interior-1"
          alt="Ravi Enterprises Hardware & Locks Display Wall"
          slotLabel="/shop interior.jpeg"
          variant="dark"
          aspect="4/3"
          imgPosition="object-center"
          badgeText="Hardware Gallery"
          className="h-[34vh] min-h-[240px] w-full rounded-2xl"
        />
      </div>
      <div className="glass-surface-dark overflow-hidden rounded-3xl p-2">
        <EditorialImage
          src={siteMedia.showroomInterior2}
          slotId="re-showroom-interior-2"
          alt="Ravi Enterprises Handles & Laminate Counter"
          slotLabel="/interior.jpeg"
          variant="dark"
          aspect="4/3"
          imgPosition="object-center"
          badgeText="Handles & Laminates"
          className="h-[34vh] min-h-[240px] w-full rounded-2xl"
        />
      </div>
      <div className="glass-surface-dark overflow-hidden rounded-3xl p-2">
        <EditorialImage
          src={siteMedia.showroomInterior3}
          slotId="re-showroom-interior-3"
          alt="Inside Ravi Enterprises Showroom Burhar"
          slotLabel="/lateral interior.jpeg"
          variant="dark"
          aspect="4/3"
          imgPosition="object-center"
          badgeText="Showroom Consultation"
          className="h-[34vh] min-h-[240px] w-full rounded-2xl"
        />
      </div>
    </div>
  );
}
