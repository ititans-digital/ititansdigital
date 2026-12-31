/**
 * The SEO checks. The audit and the live editor both use this file.
 * `page` has the search settings; `facts` is what the audit read on the page (or null).
 */
const plural = (count, one, many = `${one}s`) => `${count} ${count === 1 ? one : many}`;

const has = (text, words) => (text ?? "").toLowerCase().includes(words.toLowerCase());

export function checkPageSeo(
  page,
  facts,
  { sameTitle = [], sameDescription = [], samePhrase = [], inbound, broken = [] } = {},
) {
  const list = [];
  const add = (id, level, label, tip = "", points = level === "bad" ? 15 : 5) =>
    list.push({ id, level, label, tip: level === "good" ? "" : tip, points: level === "good" ? 0 : points });
  const test = (id, passed, good, wrong, tip, level = "warn", points) =>
    add(id, passed ? "good" : level, passed ? good : wrong, tip, points);

  if (facts && facts.status !== 200) {
    add(
      "status",
      "bad",
      facts.status ? `The page answers with error ${facts.status}` : "The page could not be read",
      "Open the page and check it.",
      60,
    );
    return list;
  }

  if (!page.noindex) {
    const title = page.title.length;
    add(
      "title",
      title < 15 ? "bad" : title < 30 || title > 60 ? "warn" : "good",
      `Title is ${title} characters`,
      title > 60 ? "Google may cut it off. Aim for 30 to 60." : "Say more about the page. Aim for 30 to 60.",
    );
    const description = page.description.length;
    add(
      "description",
      description < 70 || description > 160 ? "warn" : "good",
      `Description is ${description} characters`,
      description > 160
        ? "Google may cut it off. Aim for 70 to 160."
        : "Say more, and give a reason to click. Aim for 70 to 160.",
    );
    test(
      "same-title",
      !sameTitle.length,
      "Title is used on this page only",
      `Same title as ${sameTitle.slice(0, 2).join(", ")}`,
      "Give every page its own title.",
      "bad",
      10,
    );
    test(
      "same-description",
      !sameDescription.length,
      "Description is used on this page only",
      `Same description as ${plural(sameDescription.length, "other page")}`,
      "Write a description for this page.",
    );
    test(
      "canonical",
      page.canonical === page.path,
      "Google is told to list this address",
      `Google is told to list ${page.canonical} instead`,
      "Clear the main address, unless this page is a copy of that one.",
    );
    test(
      "image",
      !!page.image,
      "Has a picture for shared links",
      "No picture for shared links",
      "Add one here, or one for the whole site in Search settings.",
      "warn",
      3,
    );
    if (!page.keyword)
      add(
        "keyword",
        "warn",
        "No search phrase chosen",
        "Choose the phrase people would type to find this page.",
        3,
      );
    else {
      test(
        "same-phrase",
        !samePhrase.length,
        "Search phrase is used for this page only",
        `Same search phrase as ${samePhrase.slice(0, 2).join(", ")}`,
        "Your pages compete with each other. Give each page its own phrase.",
      );
      test(
        "keyword-title",
        has(page.title, page.keyword),
        "Search phrase is in the title",
        "Search phrase is not in the title",
        "Use it once, near the start.",
      );
      test(
        "keyword-description",
        has(page.description, page.keyword),
        "Search phrase is in the description",
        "Search phrase is not in the description",
        "Use it once, in a natural sentence.",
        "warn",
        3,
      );
      if (facts) {
        test(
          "keyword-h1",
          facts.h1.some((item) => has(item, page.keyword)),
          "Search phrase is in the main heading",
          "Search phrase is not in the main heading",
          "Use it, or words close to it, in the main heading.",
        );
        test(
          "keyword-text",
          has(facts.text, page.keyword),
          "Search phrase is in the page text",
          "Search phrase is not in the page text",
          "Mention it in the text.",
        );
      }
    }
  }
  if (!facts) return list;

  if (!page.noindex) {
    test(
      "h1",
      facts.h1.length === 1,
      "One main heading",
      facts.h1.length ? `${facts.h1.length} main headings` : "No main heading",
      "A page needs exactly one main heading (h1).",
      facts.h1.length ? "warn" : "bad",
    );
    test(
      "headings",
      !facts.skipped,
      "Headings are in order",
      `Heading order jumps at “${facts.skipped}”`,
      "Headings should go down one level at a time.",
      "warn",
      2,
    );
    test(
      "words",
      facts.words >= 250,
      `${facts.words} words of text`,
      `Only ${plural(facts.words, "word")} of text`,
      "Pages with little text are harder to rank. Aim for 250 or more.",
    );
    if (inbound !== undefined)
      test(
        "inbound",
        inbound > 1,
        `${inbound} pages link here`,
        inbound ? "Only 1 page links here" : "No page links here",
        "Link to this page from related pages.",
        inbound ? "warn" : "bad",
        inbound ? 3 : 10,
      );
    test(
      "schema",
      facts.schema.length > 0,
      `Search markup: ${facts.schema.join(", ")}`,
      "No search markup",
      "Turn it on in Search settings.",
      "warn",
      3,
    );
  }
  test(
    "schema-valid",
    !facts.badSchema,
    "Search markup is readable",
    "Search markup has an error",
    "Check the extra search markup of this page.",
    "bad",
    10,
  );
  test(
    "alt",
    !facts.noAlt,
    "Every picture has a description",
    `${plural(facts.noAlt, "picture")} without a description`,
    "Add an alt text to each picture.",
  );
  test(
    "links",
    !broken.length,
    "No broken links",
    `Broken: ${broken.slice(0, 3).join(", ")}`,
    "Fix or remove these links.",
    "bad",
  );
  test(
    "speed",
    facts.ms < 800,
    `Server answers in ${facts.ms} ms`,
    `Server answers in ${facts.ms} ms`,
    "Aim for less than 800 ms.",
  );
  test(
    "size",
    facts.kb < 500,
    `Page code is ${facts.kb} KB`,
    `Page code is ${facts.kb} KB`,
    "Aim for less than 500 KB.",
    "warn",
    2,
  );
  return list;
}

export const scoreOf = (checks) => Math.max(0, 100 - checks.reduce((sum, item) => sum + item.points, 0));

export const scoreLevel = (score) => (score >= 85 ? "good" : score >= 65 ? "warn" : "bad");
