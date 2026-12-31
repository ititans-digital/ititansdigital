"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { publishVideo, uploadPicture } from "@/app/admin/actions";
import { Problems } from "@/components/admin/SaveBar";

export function VideoUpload() {
  const router = useRouter();
  const [share, setShare] = useState(null);
  const [message, setMessage] = useState(null);
  const send = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const file = form.elements.video.files[0];
    if (!file) return;
    if (file.size > 500 * 1024 * 1024)
      return setMessage({ text: "The video is over 500 MB. Make it smaller first." });
    setMessage(null);
    setShare(0);
    // fetch can't report progress of an upload.
    const request = new XMLHttpRequest();
    request.open("PUT", `/admin/upload?name=${encodeURIComponent(file.name)}`);
    request.responseType = "json";
    request.upload.onprogress = ({ loaded, total }) => setShare(Math.round((loaded / total) * 100));
    request.onloadend = () => {
      const reply = request.response;
      setShare(null);
      if (!reply?.ok) return setMessage({ text: reply?.problem ?? "The upload stopped. Please try again." });
      form.reset();
      setMessage({ ok: true, text: "Uploaded. Fill in the details below to put it on the website." });
      router.refresh();
    };
    request.send(file);
  };
  return (
    <form className="upload" onSubmit={send}>
      <div className="field">
        <label htmlFor="video">Choose a video, or drop it here (MP4 works best, up to 500 MB)</label>
        <input id="video" name="video" type="file" accept="video/mp4,video/quicktime,video/webm" required />
      </div>
      <button className="main" disabled={share != null}>
        {share == null ? "Upload" : `Uploading, ${share}%`}
      </button>
      {message && (
        <p className={message.ok ? "" : "problem"} role="status">
          {message.text}
        </p>
      )}
    </form>
  );
}

/** Takes a picture out of the video, one second in. Rejects when this browser can't play it. */
const takePicture = (address) =>
  new Promise((resolve, reject) => {
    const video = document.createElement("video");
    const stop = setTimeout(() => reject(new Error("slow")), 20000);
    const done = (run, value) => {
      clearTimeout(stop);
      video.removeAttribute("src");
      video.load();
      run(value);
    };
    video.muted = true;
    video.preload = "auto";
    video.onerror = () => done(reject, new Error("format"));
    video.onloadeddata = () => {
      if (!video.videoWidth) return done(reject, new Error("format"));
      video.currentTime = Math.min(1, video.duration / 2 || 0);
    };
    video.onseeked = () => {
      const scale = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
      const canvas = document.createElement("canvas");
      canvas.width = video.videoWidth * scale;
      canvas.height = video.videoHeight * scale;
      canvas.getContext("2d").drawImage(video, 0, 0, canvas.width, canvas.height);
      canvas.toBlob((blob) => done(blob ? resolve : reject, blob ?? new Error("format")), "image/jpeg", 0.82);
    };
    video.src = address;
  });

const fields = [
  ["name", "Owner’s name", true],
  ["company", "Company", true],
  ["city", "City and state", true],
  ["result", "Result, in their words", true, "Real numbers only, with the time period."],
  ["before", "What was going wrong before", false, "Shown on the case study ad page."],
];

export function VideoForm({ name, places, industries, services }) {
  const router = useRouter();
  const [problems, setProblems] = useState([]);
  const [busy, begin] = useTransition();
  const id = (field) => `${name}-${field}`;
  return (
    <details>
      <summary>Put it on the website</summary>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          begin(async () => {
            let poster = "";
            try {
              const picture = new FormData();
              picture.set("file", new File([await takePicture(`/media/${name}`)], `${name}.jpg`));
              const reply = await uploadPicture(picture);
              if (reply.ok) poster = reply.address;
            } catch (error) {
              if (error.message === "format")
                return setProblems([
                  "This browser can’t play the video, so many visitors couldn’t either. Save it as MP4 (H.264) and upload it again.",
                ]);
            }
            const reply = await publishVideo(name, {
              ...Object.fromEntries(data),
              services: data.getAll("services"),
              poster,
            });
            setProblems(reply.problems ?? []);
            if (reply.ok) router.refresh();
          });
        }}
      >
        <Problems list={problems} />
        {fields.map(([key, label, needed, hint]) => (
          <div key={key} className="field">
            <label htmlFor={id(key)}>{label}</label>
            {hint && <p className="hint">{hint}</p>}
            <input id={id(key)} name={key} required={needed} maxLength={400} />
          </div>
        ))}
        <div className="field">
          <label htmlFor={id("trade")}>Kind of business</label>
          <p className="hint">The video also shows on this industry’s page.</p>
          <select id={id("trade")} name="trade" required defaultValue="">
            <option value="">Choose one</option>
            {industries.map(([key, text]) => (
              <option key={key} value={key}>
                {text}
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label htmlFor={id("place")}>Place on the home and results pages</label>
          <p className="hint">The first three are large, with the whole story.</p>
          <select id={id("place")} name="place">
            {places.map(([key, text]) => (
              <option key={key} value={key}>
                {text}
              </option>
            ))}
            <option value="">At the end</option>
          </select>
        </div>
        <fieldset>
          <legend>What you do for them</legend>
          {services.map((text) => (
            <label key={text} className="check">
              <input type="checkbox" name="services" value={text} /> {text}
            </label>
          ))}
        </fieldset>
        <label className="check">
          <input type="checkbox" name="agreed" value="yes" required /> They agreed in writing to show this
          video, their name and their result.
        </label>
        <button className="main" disabled={busy}>
          {busy ? "One moment…" : "Put it on the website"}
        </button>
      </form>
    </details>
  );
}
