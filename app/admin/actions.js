"use server";

import { randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { endSession, passwordMatches, requireAdmin, setPassword, startSession } from "@/lib/auth";
import { checkPage, checkSection } from "@/lib/check";
import { readBlog } from "@/lib/blog";
import { contentFrom, getContent, readSaved } from "@/lib/content";
import { defaults } from "@/lib/defaults";
import { changeContent, changeMany, readHistory, versionOf } from "@/lib/edit";
import { isEmail } from "@/lib/forms";
import { changeLeads } from "@/lib/leads";
import { tooMany } from "@/lib/limit";
import {
  alertAddresses,
  changeMail,
  mailWay,
  noteEmail,
  readMail,
  retryAll,
  sendNow,
  sendWaiting,
} from "@/lib/mail";
import { listPictures, pictureName, pictureType } from "@/lib/pictures";
import {
  changeGoogle,
  forgetAnswers,
  inspectPage,
  listSites,
  measureSpeed,
  readGoogle,
  readKeyFile,
  signIn,
} from "@/lib/google";
import { showTime } from "@/lib/show";
import { removeFile, saveFile, updateJson } from "@/lib/store";
import { changeCrm, isKey, readCrm, tryKey } from "@/lib/crm";
import { checkOpenPayments } from "@/lib/payments";
import { runAudit } from "@/lib/seo/audit";
import { getPage, getPages } from "@/lib/seo/pages";
import { sendToIndexNow } from "@/lib/seo/indexnow";

import { listVideos, videoName } from "@/lib/videos";

const fail = (...problems) => ({ ok: false, problems });
const itemSections = ["industries", "services", "stories", "ownPages"];
const known = (key) => typeof key === "string" && Object.hasOwn(defaults, key);

export async function login(before, form) {
  if (tooMany(await headers(), "login", 10) || tooMany(new Headers(), "login-all", 200))
    return "Too many tries. Wait 10 minutes and try again.";
  if (!(await passwordMatches(form.get("password")))) return "That password isn’t right.";
  await startSession();
  redirect("/admin");
}

export async function logout() {
  await requireAdmin();
  await endSession();
  redirect("/admin/login");
}

export async function changePassword(before, form) {
  await requireAdmin();
  const next = form.get("next");
  if (tooMany(await headers(), "password", 10)) return { error: "Too many tries. Wait 10 minutes." };
  if (!(await passwordMatches(form.get("current")))) return { error: "Your current password isn’t right." };
  if (typeof next !== "string" || next.length < 12 || next.length > 200)
    return { error: "Use at least 12 characters for the new password." };
  if (next !== form.get("again")) return { error: "The two new passwords aren’t the same." };
  await setPassword(next);
  await startSession();
  return { done: true };
}

/** Saves a whole section, after checking it. */
export async function saveSection(key, value, version) {
  await requireAdmin();
  if (!known(key)) return fail("Unknown section.");
  const result = checkSection(key, value, await getContent());
  if (result.problems.length) return fail(...result.problems);
  return { ...(await changeContent(key, () => result.value, { version })), value: result.value };
}

/**
 * Saves one form. `value.emails` is the list on the screen: when it is the same as the usual addresses, the form
 * keeps following those. `booking` has the Calendly address and the hours, which are saved with the settings.
 */
export async function saveForm(id, value, versions, booking) {
  await requireAdmin();
  const key = `form.${id}`;
  if (!known(key) || !value || typeof value !== "object") return fail("Unknown form.");
  const [content, usual] = await Promise.all([getContent(), alertAddresses()]);
  const { settings } = content;
  const typed = [value.emails ?? []]
    .flat()
    .map((email) => String(email).trim())
    .filter(Boolean);
  if (value.alerts && !typed.length) return fail("Add at least one email address, or turn the emails off.");
  const sorted = (list) => list.map((email) => email.toLowerCase()).sort().join();
  const emails = sorted(typed) === sorted(usual) ? [] : typed;
  const result = checkSection(key, { ...value, emails }, content);
  const problems = [...result.problems];
  const changes = [{ key, version: versions?.form, change: () => result.value }];
  if (id === "booking" && booking && typeof booking === "object") {
    const next = { ...settings, booking: { ...settings.booking, ...booking } };
    const checked = checkSection("settings", next, content);
    problems.push(...checked.problems);
    if (JSON.stringify(checked.value.booking) !== JSON.stringify(settings.booking))
      changes.push({
        key: "settings",
        version: versions?.settings,
        change: (saved) => ({ ...saved, booking: checked.value.booking }),
      });
  }
  if (problems.length) return fail(...problems);
  const reply = await changeMany(changes);
  if (!reply.ok) return reply;
  const [now, forSettings] = await Promise.all([getContent(), versionOf("settings")]);
  return {
    ok: true,
    form: now.forms[id],
    booking: id === "booking" ? now.settings.booking : undefined,
    versions: { form: reply.version, settings: forSettings },
  };
}

export async function resetSection(key) {
  await requireAdmin();
  if (!known(key)) return fail("Unknown section.");
  return changeContent(key, () => undefined, { note: "Back to the original" });
}

/** Changes the list of a section that is edited one item at a time. */
async function changeList(section, version, note, change) {
  if (!itemSections.includes(section)) return fail("Unknown list.");
  const content = await getContent();
  const list = change([...content[section]]);
  if (!list) return fail("That item no longer exists. Reload the page.");
  const result = checkSection(section, list, content);
  if (result.problems.length) return fail(...result.problems);
  return changeContent(section, () => result.value, { version, note });
}

export async function saveItem(section, id, item, version) {
  await requireAdmin();
  if (!item || typeof item !== "object") return fail("Nothing to save.");
  let saved = id;
  const reply = await changeList(section, version, item.nav || item.name || item.id, (list) => {
    if (id) {
      const at = list.findIndex((entry) => entry.id === id);
      if (at < 0) return null;
      list[at] = { ...item, id };
    } else {
      saved =
        section === "stories" ? `story-${randomBytes(4).toString("hex")}` : String(item.id ?? "").trim();
      list.push({ ...item, id: saved });
    }
    return list;
  });
  return { ...reply, id: saved };
}

export async function deleteItem(section, id) {
  await requireAdmin();
  return changeList(section, undefined, `Removed ${id}`, (list) =>
    list.some((item) => item.id === id) ? list.filter((item) => item.id !== id) : null,
  );
}

export async function moveItem(section, id, by) {
  await requireAdmin();
  return changeList(section, undefined, `Moved ${id}`, (list) => {
    const at = list.findIndex((item) => item.id === id);
    const to = at + (by > 0 ? 1 : -1);
    if (at < 0) return null;
    if (list[to]) [list[at], list[to]] = [list[to], list[at]];
    return list;
  });
}

/** Saves the search settings of one page, then reads the page again for its score. */
export async function savePage(path, value, version) {
  await requireAdmin();
  if (typeof path !== "string" || !(await getPage(path))) return fail("Unknown page.");
  const result = checkPage(value);
  if (result.problems.length) return fail(...result.problems);
  const empty = !Object.keys(result.value).length;
  const reply = await changeContent(
    `page:${path}`,
    () => (empty ? undefined : { ...result.value, changed: new Date().toISOString() }),
    { version },
  );
  if (reply.ok) await runAudit([path]);
  return reply;
}

export async function audit() {
  await requireAdmin();
  await runAudit();
  return { ok: true };
}

export async function restore(id) {
  await requireAdmin();
  const entry = (await readHistory()).find((item) => item.id === id);
  if (!entry) return fail("That change is no longer in the history.");
  return changeMany(
    [entry, ...(entry.also ?? [])].map(({ key, before }) => ({ key, change: () => before ?? undefined })),
    { note: `Restored from ${new Date(entry.at).toLocaleString("en-US", { timeZone: "America/Chicago" })}` },
  );
}

/** Puts back a downloaded copy of the website. Every part is checked like a normal save, and History can undo it. */
export async function restoreBackup(text) {
  await requireAdmin();
  let copy;
  try {
    copy = JSON.parse(text);
  } catch {}
  const isGroup = (value) => value && typeof value === "object" && !Array.isArray(value);
  if (!isGroup(copy) || !isGroup(copy.sections) || !isGroup(copy.pages))
    return fail("That isn’t a website backup. Choose the file ititans-website.json you downloaded here.");
  const sections = Object.entries(copy.sections).filter(([key]) => known(key));
  const content = contentFrom({ sections: Object.fromEntries(sections), pages: copy.pages });
  const saved = await readSaved();
  const next = new Map();
  for (const key of Object.keys(saved.sections)) next.set(key, undefined);
  for (const path of Object.keys(saved.pages)) next.set(`page:${path}`, undefined);
  const problems = [];
  for (const [key, value] of sections) {
    const result = checkSection(key, value, content);
    problems.push(...result.problems);
    next.set(key, result.value);
  }
  for (const [path, value] of Object.entries(copy.pages)) {
    if (!path.startsWith("/")) continue;
    const result = checkPage(value);
    problems.push(...result.problems.map((item) => `${path}: ${item}`));
    const changed = typeof value?.changed === "string" ? { changed: value.changed.slice(0, 30) } : {};
    next.set(`page:${path}`, { ...result.value, ...changed });
  }
  if (problems.length) return fail(...problems.slice(0, 8));
  const changes = [...next].map(([key, value]) => ({ key, change: () => value }));
  if (!changes.length) return fail("This backup is of the original website, and nothing is changed now.");
  return changeMany(changes, { note: "Restored from a backup file" });
}

const statuses = ["new", "contacted", "qualified", "won", "lost"];

const changeLead = async (id, change) => {
  let found = false;
  await changeLeads((data) => {
    const lead = data.leads.find((item) => item.id === id);
    if (!lead) return;
    found = true;
    change(lead, data);
    return data;
  });
  return found ? { ok: true } : fail("That lead no longer exists.");
};

export async function setLeadStatus(id, status) {
  await requireAdmin();
  if (!statuses.includes(status)) return fail("Unknown status.");
  return changeLead(id, (lead) => {
    lead.status = status;
  });
}

export async function addLeadNote(id, note) {
  await requireAdmin();
  const text = typeof note === "string" ? note.trim().slice(0, 5000) : "";
  if (!text) return fail("Write a note first.");
  return changeLead(id, (lead) => {
    lead.notes = [{ at: new Date().toISOString(), text }, ...lead.notes].slice(0, 200);
  });
}

export async function deleteLead(id) {
  await requireAdmin();
  return changeLead(id, (lead, data) => {
    data.leads = data.leads.filter((item) => item !== lead);
    data.bookings = data.bookings.filter((item) => item.lead !== id);
  });
}

export async function cancelBooking(id) {
  await requireAdmin();
  let found = false;
  await changeLeads((data) => {
    const booking = data.bookings.find((item) => item.id === id);
    if (!booking) return;
    found = true;
    booking.cancelled ??= new Date().toISOString();
    return data;
  });
  return found ? { ok: true } : fail("That booking no longer exists.");
}

export async function uploadPicture(form) {
  await requireAdmin();
  const file = form.get("file");
  if (!(file instanceof File) || !file.size) return fail("Choose a picture first.");
  if (file.size > 4 * 1024 * 1024) return fail("The picture is over 4 MB. Make it smaller first.");
  const bytes = Buffer.from(await file.arrayBuffer());
  const type = pictureType(bytes);
  if (!type) return fail("Use a PNG, JPG or WebP picture.");
  const name =
    file.name
      .replace(/\.[^.]*$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 50) || "picture";
  const saved = `${name}-${randomBytes(3).toString("hex")}.${type}`;
  await saveFile("media", saved, bytes);
  return { ok: true, address: `/media/${saved}` };
}

export async function pictureList() {
  await requireAdmin();
  return (await listPictures()).map(({ address, name }) => ({ address, name }));
}

export async function deletePicture(name) {
  await requireAdmin();
  if (!pictureName.test(name)) return fail("Unknown picture.");
  const { settings, ...content } = await getContent();
  if (JSON.stringify([content, await readBlog()]).includes(`/media/${name}`))
    return fail("This picture is used on the website. Take it off the page first.");
  await removeFile("media", name);
  return { ok: true };
}

/** Saves titles, descriptions and search phrases of many pages at once. Only the given fields change. */
export async function savePages(rows) {
  await requireAdmin();
  if (!Array.isArray(rows) || !rows.length || rows.length > 200) return fail("Nothing to save.");
  const paths = new Set((await getPages()).map((page) => page.path));
  const { pages } = await getContent();
  const changes = [];
  const seen = new Set();
  for (const row of rows) {
    if (!paths.has(row?.path) || seen.has(row.path)) return fail("Unknown page. Reload and try again.");
    seen.add(row.path);
    const fields = Object.fromEntries(
      ["title", "description", "keyword"]
        .filter((key) => typeof row[key] === "string")
        .map((key) => [key, row[key]]),
    );
    const result = checkPage({ ...pages[row.path], ...fields });
    if (result.problems.length) return fail(`${row.path}: ${result.problems[0]}`);
    changes.push({
      key: `page:${row.path}`,
      change: (before) => {
        const { value } = checkPage({ ...before, ...fields });
        return Object.keys(value).length ? { ...value, changed: new Date().toISOString() } : undefined;
      },
    });
  }
  return changeMany(changes, { note: "Edited together" });
}

/** Gives an industry or service page a new address, and sends the old one there. */
export async function changeAddress(path, name) {
  await requireAdmin();
  const page = typeof path === "string" && (await getPage(path));
  const section =
    page && ((page.service && "services") || (page.industry && "industries") || (page.ownPage && "ownPages"));
  if (!section) return fail("This page has a fixed address.");
  const from = path.split("/").at(-1);
  const to = typeof name === "string" ? name.trim().toLowerCase() : "";
  if (to === from) return fail("That is already its address.");
  const next = path.slice(0, -from.length) + to;
  const content = await getContent();
  const rename = (list) => list.map((item) => (item.id === from ? { ...item, id: to } : item));
  const list = checkSection(section, rename(content[section]), content);
  const swap = (address) => {
    const [start] = address.split(/[?#]/);
    return start === path ? next + address.slice(start.length) : address;
  };
  const redirects = checkSection(
    "redirects",
    [
      ...content.redirects
        .filter((item) => item.from !== next && item.from !== path)
        .map((item) => ({ ...item, to: swap(item.to) })),
      { from: path, to: next, permanent: true },
    ],
    content,
  );
  const problems = [...list.problems, ...redirects.problems];
  if (problems.length) return fail(...problems);
  const changes = [
    { key: section, change: () => list.value },
    { key: "redirects", change: () => redirects.value },
  ];
  const own = content.pages[path];
  if (own) {
    changes.push({ key: `page:${path}`, change: () => undefined });
    changes.push({
      key: `page:${next}`,
      change: () => ({ ...own, ...(own.canonical ? { canonical: swap(own.canonical) } : {}) }),
    });
  }
  const { navigation, stories } = content;
  const links = (rows) => rows.map(([address, text]) => [swap(address), text]);
  const menu = {
    ...navigation,
    menu: links(navigation.menu),
    tools: links(navigation.tools),
    company: links(navigation.company),
  };
  if (JSON.stringify(menu) !== JSON.stringify(navigation))
    changes.push({ key: "navigation", change: () => menu });
  if (section === "industries" && stories.some((story) => story.trade === from))
    changes.push({
      key: "stories",
      change: () => stories.map((story) => (story.trade === from ? { ...story, trade: to } : story)),
    });
  const reply = await changeMany(changes, { note: `${path} is now ${next}` });
  if (reply.ok) await runAudit([next]);
  return { ...reply, path: next };
}

export async function tellSearchEngines() {
  await requireAdmin();
  return sendToIndexNow();
}

/** Turns online payments on or off. A new key is only kept after the CRM accepts it. */
export async function saveCrm(on, typed) {
  await requireAdmin();
  const key = String(typed ?? "")
    .trim()
    .replace(/^(ITITANS_API_KEY=|Bearer\s+)/i, "");
  if (key && !isKey(key))
    return fail("That doesn’t look like the API key. It starts with itw_. Copy all of it.");
  const used = key || (await readCrm()).key;
  if (on && !used) return fail("Paste your API key first.");
  if (key || on) {
    const { problem } = await tryKey(used);
    if (problem) return fail(`Not saved. ${problem}`);
  }
  await changeCrm({ on: on === true, ...(key ? { key } : {}) });
  revalidatePath("/", "layout");
  return { ok: true };
}

export async function removeCrmKey() {
  await requireAdmin();
  await changeCrm({ on: false, key: "" });
  revalidatePath("/", "layout");
  return { ok: true };
}

/** Connects the mailbox that sends alerts. It is only kept after a test email went out. */
export async function saveMail(form) {
  await requireAdmin();
  const get = (key) => String(form?.[key] ?? "").trim().slice(0, 300);
  const user = get("user");
  const host = get("host").toLowerCase();
  const port = Number(get("port"));
  const before = await readMail();
  // Google shows an app password in groups of four letters.
  const typed = /(^|\.)(gmail|google)\.com$/.test(host) ? get("password").replace(/\s+/g, "") : get("password");
  // A saved password is never sent to another server than the one it was for.
  const password = typed || (host === before.host && user === before.user ? before.password : "");
  if (!isEmail(user)) return fail("Enter a real email address.");
  if (!/^[a-z0-9.-]+$/.test(host)) return fail("The mail server looks like smtp.gmail.com.");
  if (!(Number.isInteger(port) && port > 0 && port < 65536)) return fail("The port is a number, such as 465.");
  if (!password) return fail("Paste the app password.");
  if (!(await alertAddresses()).length)
    return fail("Fill in “Email for alerts” first, under Business, Plans and offer.");
  const mail = { on: true, host, port, user, password };
  return testMail(mail, mail);
}

/** Changes the address the hosting sends from, "" for its own. It is only saved after a test email went out. */
export async function saveSender(typed) {
  await requireAdmin();
  const sender = String(typed ?? "").trim().slice(0, 300);
  if (sender && !isEmail(sender)) return fail("Enter a real email address.");
  const settings = await mailWay();
  if (settings.way !== "hosting") return fail("Your hosting can’t send email by itself. Connect a mailbox.");
  if (!(await alertAddresses()).length)
    return fail("Fill in “Email for alerts” first, under Business, Plans and offer.");
  return testMail({ ...settings, sender }, { sender });
}

/** Sends a test email. After that the change is saved, and everything that waits goes out too. */
async function testMail(settings, change) {
  const subject = "Email alerts are on";
  const { to, problem } = await sendNow(settings, {
    subject,
    text: "This is a test from your website. From now on you get an email here for every form.",
  });
  if (problem) return fail(problem);
  await changeMail(change);
  await updateJson("outbox", { items: [] }, (data) => ({
    ...data,
    ...noteEmail(data, { subject, to }),
  }));
  await retryAll();
  await sendWaiting();
  return { ok: true };
}

/** Disconnects the mailbox. The hosting sends the emails then, if it can. */
export async function turnOffMail() {
  await requireAdmin();
  await changeMail({ on: false, password: "" });
  return { ok: true };
}

/** Asks the CRM about every order that was started, now. */
export async function checkPayments() {
  await requireAdmin();
  const { problem } = await checkOpenPayments(true);
  return problem ? fail(problem) : { ok: true };
}

/** Connects Search Console with the key file of a service account. It is only kept after Google accepts it. */
export async function connectSearchConsole(text) {
  await requireAdmin();
  const account = readKeyFile(text);
  if (account.problem) return fail(account.problem);
  forgetAnswers();
  const { problem } = await signIn(account);
  if (problem) return fail(problem);
  await changeGoogle({ ...account, site: "" });
  return refreshGoogle();
}

/** Asks Google again. The website itself is chosen without a question when it is in the account. */
export async function refreshGoogle() {
  await requireAdmin();
  forgetAnswers();
  const { sites, own, problem } = await listSites();
  if (problem) return { ok: true };
  const { site } = await readGoogle();
  if (!sites.includes(site)) await changeGoogle({ site: own[0] ?? "" });
  return { ok: true };
}

export async function chooseSite(name) {
  await requireAdmin();
  const { sites = [], problem } = await listSites();
  if (!sites.includes(name)) return fail(problem ?? "This account can’t see that website.");
  await changeGoogle({ site: name });
  return { ok: true };
}

export async function disconnectSearchConsole() {
  await requireAdmin();
  forgetAnswers();
  await changeGoogle({ email: "", key: "", site: "" });
  return { ok: true };
}

const verdicts = {
  PASS: "Yes, it is in Google",
  FAIL: "No, there is an error",
  NEUTRAL: "No, not in Google",
};
const words = (text) => text && text[0] + text.slice(1).replaceAll("_", " ").toLowerCase();

/** What Google knows about one page of the website. */
export async function checkInGoogle(path) {
  await requireAdmin();
  const page = await getPage(path);
  if (!page) return fail("Unknown page.");
  const { site } = await getContent();
  const { result, problem } = await inspectPage(new URL(page.path, site.url).href);
  if (problem) return fail(problem);
  return {
    ok: true,
    rows: [
      ["In Google", verdicts[result.verdict] ?? "Google doesn’t know yet"],
      ["Why", result.coverageState],
      ["Last read by Google", result.lastCrawlTime && showTime(result.lastCrawlTime)],
      ["Read as", words(result.crawledAs)],
      ["robots.txt", words(result.robotsTxtState)],
      ["Opening the page", words(result.pageFetchState)],
      ["Main address, by Google", result.googleCanonical],
      ["Main address, by you", result.userCanonical],
    ].filter(([, value]) => value && !/unspecified/i.test(value)),
  };
}

export async function saveSpeedKey(typed) {
  await requireAdmin();
  const key = String(typed ?? "").trim();
  if (!/^[\w.-]{20,200}$/.test(key)) return fail("That doesn’t look like an API key. Copy all of it.");
  await changeGoogle({ speedKey: key });
  return { ok: true };
}

/** Tests one page on a phone and a computer, and keeps the result. */
export async function testSpeed(path) {
  await requireAdmin();
  const page = await getPage(path);
  if (!page) return fail("Unknown page.");
  const address = new URL(page.path, (await getContent()).site.url).href;
  const [mobile, desktop] = await Promise.all(
    ["mobile", "desktop"].map((look) => measureSpeed(address, look)),
  );
  if (mobile.result || desktop.result)
    await updateJson("speed", {}, (tests) => ({
      ...tests,
      [page.path]: { mobile: mobile.result, desktop: desktop.result },
    }));
  const problems = [...new Set([mobile.problem, desktop.problem].filter(Boolean))];
  return problems.length ? fail(...problems) : { ok: true };
}

/** Links a video to a story, which puts it on the website. */
export async function publishVideo(name, form) {
  await requireAdmin();
  const video = (await listVideos()).find((item) => item.name === name && item.address);
  if (!video || !form) return fail("That video is no longer here. Reload the page.");
  if (form.agreed !== "yes") return fail("You need their written agreement first.");
  const text = (key) =>
    String(form[key] ?? "")
      .trim()
      .slice(0, 400);
  if (!text("name") || !text("company") || !text("city") || !text("result"))
    return fail("Fill in the name, company, city and result.");
  const { stories, industries, services } = await getContent();
  if (stories.some((story) => story.video === video.address))
    return fail("This video is already on the website.");
  if (!industries.some((item) => item.id === form.trade)) return fail("Choose the kind of business.");
  const details = {
    name: text("name"),
    company: text("company"),
    city: text("city"),
    result: text("result"),
    before: text("before"),
    trade: form.trade,
    services: services.map((item) => item.name).filter((item) => form.services?.includes(item)),
    video: video.address,
    youtube: "",
    poster: /^\/media\/[a-z0-9-]+\.jpg$/.test(form.poster) ? form.poster : "",
    approved: true,
  };
  return changeList("stories", undefined, `Video of ${details.company}`, (list) => {
    const at = list.findIndex((story) => story.id === form.place && !story.approved);
    if (form.place && at < 0) return null;
    if (at < 0) list.push({ ...details, id: `story-${randomBytes(4).toString("hex")}` });
    else list[at] = { ...list[at], ...details };
    return list;
  });
}

export async function deleteVideo(name) {
  await requireAdmin();
  if (!videoName.test(name)) return fail("Unknown video.");
  const { settings, ...content } = await getContent();
  if (JSON.stringify(content).includes(`/media/${name}`))
    return fail("This video is on the website. Take it out of the story first.");
  await removeFile("testimonials", name);
  return { ok: true };
}
