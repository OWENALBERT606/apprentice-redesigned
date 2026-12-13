import { notFound } from "next/navigation";
import { AdminForm, ConfirmButton, PhotoField } from "@/components/admin/form";
import { findSection } from "@/components/admin/post-sections";
import { Field, PageTitle, Panel, PublishBox, textHint } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth";
import { dateValue } from "@/lib/labels";
import { db } from "@/prisma/db";
import { deletePost, savePost } from "../../../actions";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ section: string; id: string }>;
}) {
  await requireAdmin();
  const { section: name, id } = await params;
  const section = findSection(name) ?? notFound();
  const post =
    id === "new"
      ? null
      : ((await db.post.findFirst({
          where: { id, kind: section.kind },
          include: { photo: { select: { id: true, alt: true } } },
        })) ?? notFound());

  return (
    <>
      <PageTitle title={post ? `Edit ${section.one}` : `New ${section.one}`}>
        {post && (
          <form action={deletePost}>
            <input hidden type="hidden" name="id" value={post.id} />
            <ConfirmButton question={`Delete "${post.title}"? This can't be undone.`}>
              Delete
            </ConfirmButton>
          </form>
        )}
      </PageTitle>
      <Panel>
        <AdminForm action={savePost} submit="Save">
          <input hidden type="hidden" name="id" value={post?.id ?? ""} />
          <input hidden type="hidden" name="kind" value={section.kind} />
          <Field name="title" label="Title" value={post?.title} required maxLength={160} />
          <Field name="date" label="Date" type="date" value={dateValue(post?.date ?? new Date())} required />
          <Field
            name="summary"
            label="Summary"
            hint="One or two sentences, shown in search results and shared links."
            value={post?.summary}
            rows={2}
            required
            maxLength={300}
          />
          <Field name="body" label="Full text" hint={textHint} value={post?.body} rows={14} required />
          <PhotoField
            current={post?.photo ? `/media/${post.photo.id}` : undefined}
            alt={post?.photo?.alt}
          />
          <PublishBox published={post?.published ?? false} />
        </AdminForm>
      </Panel>
    </>
  );
}
