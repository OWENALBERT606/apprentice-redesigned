import Image from "next/image";
import { AdminForm, ConfirmButton, PhotoField } from "@/components/admin/form";
import { Nothing, PageTitle, Panel, Saved } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { getGalleryPhotos } from "@/lib/content";
import { addGalleryPhoto, removeGalleryPhoto } from "../../actions";

export default async function GalleryAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const photos = await getGalleryPhotos();

  return (
    <>
      <PageTitle title="Gallery" />
      <Saved show={Boolean((await searchParams).saved)} />
      <div className="grid items-start gap-6 lg:grid-cols-[2fr_3fr]">
        <Panel>
          <h2 className="mb-5 text-xl font-semibold">Add a photo</h2>
          {/* A new key after each upload clears the form. */}
          <AdminForm key={photos[0]?.id} action={addGalleryPhoto} submit="Add to gallery">
            <PhotoField />
          </AdminForm>
        </Panel>
        {photos.length ? (
          <ul className="grid grid-cols-2 gap-4">
            {photos.map((photo) => (
              <li key={photo.id} className="flex flex-col rounded-2xl bg-white p-2.5">
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg">
                  <Image
                    src={`/media/${photo.id}`}
                    alt={photo.alt}
                    fill
                    sizes="320px"
                    className="object-cover"
                  />
                </div>
                <p className="mt-2.5 px-1.5">{photo.alt}</p>
                <form action={removeGalleryPhoto} className="mt-auto">
                  <input hidden type="hidden" name="id" value={photo.id} />
                  <ConfirmButton question="Remove this photo from the gallery?">
                    Remove
                  </ConfirmButton>
                </form>
              </li>
            ))}
          </ul>
        ) : (
          <Nothing>
            Photos you add appear first on the Gallery page, before the ones
            that came with the website.
          </Nothing>
        )}
      </div>
    </>
  );
}
