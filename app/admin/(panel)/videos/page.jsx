import Link from "next/link";
import { deleteVideo } from "@/app/admin/actions";
import { ActionButton } from "@/components/admin/ActionButton";
import { VideoForm, VideoUpload } from "@/components/admin/VideoForms";
import { Empty, PageHead } from "@/components/admin/PageHead";
import { requireAdmin } from "@/lib/auth";
import { getContent } from "@/lib/content";
import { listVideos, videoFolder } from "@/lib/videos";

export default async function VideosPage() {
  await requireAdmin();
  const [videos, folder, { stories, industries, services }] = await Promise.all([
    listVideos(),
    videoFolder(),
    getContent(),
  ]);
  const open = stories.filter((story) => !story.approved && !story.video && !story.youtube);
  return (
    <>
      <PageHead title="Testimonial videos">
        Upload a video, fill in who it is, then put it on the website.
      </PageHead>
      <section className="panel">
        <VideoUpload />
        {folder && (
          <p className="hint">
            Or copy videos into this folder, then reload this page: <code>{folder}</code>
          </p>
        )}
      </section>
      {videos.map((video) => {
        const story = stories.find((item) => item.video && item.video === video.address);
        return (
          <section key={video.name} className="panel video-item">
            {video.problem ? (
              <p className="problem">
                {video.name}: {video.problem}
              </p>
            ) : (
              <>
                <video src={video.address} controls preload="metadata" playsInline />
                <div>
                  <h2>{story ? `${story.name}, ${story.company}` : video.name}</h2>
                  <p className="hint">
                    {video.name}, {Math.max(1, Math.round(video.size / 1024 / 1024))} MB
                  </p>
                  {story ? (
                    <p>
                      <span className="tag won">On the website</span>{" "}
                      <Link prefetch={false} href={`/admin/content/stories?item=${story.id}`}>
                        Edit
                      </Link>{" "}
                      <a href="/results" target="_blank" rel="noreferrer">
                        See it
                      </a>
                    </p>
                  ) : (
                    <>
                      <VideoForm
                        name={video.name}
                        places={open.map((item) => [
                          item.id,
                          `Place ${stories.indexOf(item) + 1}${stories.indexOf(item) < 3 ? ", large" : ""}`,
                        ])}
                        industries={industries.map((item) => [item.id, item.nav])}
                        services={services.map((item) => item.name)}
                      />
                      <ActionButton
                        action={deleteVideo}
                        values={[video.name]}
                        className="danger"
                        yes="Yes, delete it"
                        ask="Delete this video file? This can’t be undone."
                      >
                        Delete
                      </ActionButton>
                    </>
                  )}
                </div>
              </>
            )}
          </section>
        );
      })}
      {!videos.length && (
        <Empty icon="video" title="No videos yet">
          Your first video shows here after you upload it. Nothing goes on the website until you say so.
        </Empty>
      )}
    </>
  );
}
