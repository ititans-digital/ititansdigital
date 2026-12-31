import { deletePicture } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { CopyButton, UploadForm } from "@/components/admin/Forms";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { listPictures } from "@/lib/pictures";

export default async function PicturesPage() {
  await requireAdmin();
  const list = await listPictures();
  return (
    <>
      <PageHead title="Pictures">
        Upload a picture here, then choose it on any screen that asks for one.
      </PageHead>
      <section className="panel">
        <UploadForm />
      </section>
      {list.length ? (
        <ul className="pictures">
          {list.map((item) => (
            <li key={item.name} className="panel">
              <img src={item.address} alt={item.name} loading="lazy" />
              <p>
                {item.address}
                <br />
                <small>{Math.max(1, Math.round(item.size / 1024))} KB</small>
              </p>
              <p className="row">
                <CopyButton text={item.address} />
                <ActionButton
                  action={deletePicture}
                  values={[item.name]}
                  yes="Yes, delete it"
                  ask="Delete this picture? This can’t be undone."
                >
                  Delete
                </ActionButton>
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <Empty icon="image" title="No pictures yet">
          Pictures you upload show here, ready to use on your pages.
        </Empty>
      )}
    </>
  );
}
