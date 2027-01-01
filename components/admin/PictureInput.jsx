"use client";

import { useRef, useState, useTransition } from "react";
import { pictureList, uploadPicture } from "@/app/admin/actions";
import { copiedPicture, picturesIn, uploadPasted } from "@/components/admin/pasted";

/** Address of a picture, with a small preview, buttons to upload or paste one, and the pictures uploaded before. */
export function PictureInput({ value, onChange, ...props }) {
  const fileRef = useRef(null);
  const [list, setList] = useState(null);
  const [problem, setProblem] = useState("");
  const [busy, begin] = useTransition();
  const upload = (file) => {
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) return setProblem("The picture is over 4 MB. Make it smaller first.");
    const data = new FormData();
    data.set("file", file);
    begin(async () => {
      const reply = await uploadPicture(data);
      setProblem(reply.ok ? "" : reply.problems.join(" "));
      if (reply.ok) onChange(reply.address);
      fileRef.current.value = "";
    });
  };
  const paste = (find) =>
    begin(async () => {
      const { file, problem: missing } = await find();
      const reply = file ? await uploadPasted(file) : { problem: missing };
      setProblem(reply.problem ?? "");
      if (reply.address) onChange(reply.address);
    });
  return (
    <div className="picture-input">
      {value && <img src={value} alt="" />}
      <div>
        <input
          type="text"
          {...props}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onPaste={(event) => {
            const [file] = picturesIn(event.clipboardData);
            if (!file) return;
            event.preventDefault();
            paste(async () => ({ file }));
          }}
        />
        <p className="row">
          <button type="button" disabled={busy} onClick={() => fileRef.current.click()}>
            {busy ? "Uploading…" : "Upload a picture"}
          </button>
          <button type="button" disabled={busy} onClick={() => paste(copiedPicture)}>
            Paste a picture
          </button>
          <button
            type="button"
            aria-expanded={!!list}
            onClick={async () => setList(list ? null : await pictureList())}
          >
            Choose from your pictures
          </button>
          <input
            ref={fileRef}
            type="file"
            hidden
            accept="image/png,image/jpeg,image/webp"
            onChange={(event) => upload(event.target.files[0])}
          />
        </p>
        {problem && (
          <p className="problem" role="alert">
            {problem}
          </p>
        )}
        {list && (
          <div className="picture-choices">
            {list.map(({ address, name }) => (
              <button
                key={address}
                type="button"
                aria-label={`Use ${name}`}
                onClick={() => {
                  onChange(address);
                  setList(null);
                }}
              >
                <img src={address} alt="" loading="lazy" />
              </button>
            ))}
            {!list.length && <p className="hint">No pictures yet. Upload one first.</p>}
          </div>
        )}
      </div>
    </div>
  );
}
