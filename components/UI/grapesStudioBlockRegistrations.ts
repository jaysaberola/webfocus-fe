import {
  FORMS_BLOCKS_CATEGORY,
  FOUNDATION_BLOCK_STYLES,
  addBlock,
} from "./grapesStudio";

export const registerBasicStudioBlocks = (editor: any) => {
  const basic = "Basic";

  addBlock(editor, "cms-basic-heading", {
    label: "Heading",
    category: basic,
    attributes: { class: "fa fa-header" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-heading"],
  });

  addBlock(editor, "cms-basic-button", {
    label: "Button",
    category: basic,
    attributes: { class: "fa fa-square" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-button"],
  });

  addBlock(editor, "cms-basic-divider", {
    label: "Divider",
    category: basic,
    attributes: { class: "fa fa-minus" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-divider"],
  });

  addBlock(editor, "cms-basic-spacer", {
    label: "Spacer",
    category: basic,
    attributes: { class: "fa fa-arrows-v" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-spacer"],
  });

  addBlock(editor, "cms-basic-list", {
    label: "Bullet list",
    category: basic,
    attributes: { class: "fa fa-list-ul" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-list"],
  });

  addBlock(editor, "cms-basic-alert", {
    label: "Callout",
    category: basic,
    attributes: { class: "fa fa-info-circle" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-alert"],
  });

  addBlock(editor, "cms-basic-icon-text", {
    label: "Icon + text",
    category: basic,
    attributes: { class: "fa fa-star" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-icon-text"],
  });

  addBlock(editor, "cms-basic-columns-4", {
    label: "4 Columns",
    category: basic,
    attributes: { class: "fa fa-columns" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-columns-4"],
  });

  addBlock(editor, "cms-basic-image-caption", {
    label: "Image + caption",
    category: basic,
    attributes: { class: "fa fa-image" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-image-caption"],
  });

  addBlock(editor, "cms-basic-youtube", {
    label: "YouTube video",
    category: basic,
    attributes: { class: "fa fa-play" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-youtube"],
  });

  addBlock(editor, "cms-basic-video-file", {
    label: "Video (MP4)",
    category: basic,
    attributes: { class: "fa fa-film" },
    content: FOUNDATION_BLOCK_STYLES["cms-basic-video-file"],
  });
};

/** Merge duplicate Grapes categories when custom blocks used category id `Forms` instead of `forms`. */
export const consolidateFormsBlockCategory = (editor: any) => {
  const bm = editor.BlockManager;
  const categories = bm?.getCategories?.();
  if (!bm?.getAll || !categories) return;

  let formsCategory: any = null;
  const registerCategory = (cat: any) => {
    if (!cat?.get) return;
    const id = String(cat.get("id") || "").toLowerCase();
    if (id === FORMS_BLOCKS_CATEGORY.id) {
      if (!formsCategory || cat.get("id") === FORMS_BLOCKS_CATEGORY.id) {
        formsCategory = cat;
      }
    }
  };

  if (typeof categories.each === "function") categories.each(registerCategory);
  else if (typeof categories.forEach === "function") categories.forEach(registerCategory);

  if (!formsCategory && typeof categories.add === "function") {
    formsCategory = categories.add({ ...FORMS_BLOCKS_CATEGORY });
  }
  if (!formsCategory) return;

  formsCategory.set("id", FORMS_BLOCKS_CATEGORY.id);
  formsCategory.set("label", FORMS_BLOCKS_CATEGORY.label);

  bm.getAll().forEach((block: any) => {
    const category = block.get("category");
    if (!category) return;
    const catId =
      typeof category === "string"
        ? category
        : String(category.get?.("id") || category.get?.("label") || "");
    if (catId === "Forms" || catId.toLowerCase() === FORMS_BLOCKS_CATEGORY.id) {
      block.set("category", formsCategory, { silent: true });
    }
  });

  if (typeof categories.filter === "function") {
    categories
      .filter((cat: any) => {
        const id = String(cat?.get?.("id") || "");
        return (id === "Forms" || id.toLowerCase() === FORMS_BLOCKS_CATEGORY.id) && cat !== formsCategory;
      })
      .forEach((dup: any) => {
        categories.remove?.(dup);
      });
  }
};

export const registerFormStudioBlocks = (editor: any) => {
  const forms = FORMS_BLOCKS_CATEGORY;

  addBlock(editor, "cms-form-newsletter", {
    label: "Newsletter signup",
    category: forms,
    attributes: { class: "fa fa-envelope" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-newsletter"],
  });

  addBlock(editor, "cms-form-contact-minimal", {
    label: "Minimal contact",
    category: forms,
    attributes: { class: "fa fa-paper-plane" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-contact-minimal"],
  });

  addBlock(editor, "cms-form-quote", {
    label: "Quote request",
    category: forms,
    attributes: { class: "fa fa-file-lines" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-quote"],
  });

  addBlock(editor, "cms-form-appointment", {
    label: "Appointment booking",
    category: forms,
    attributes: { class: "fa fa-calendar" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-appointment"],
  });

  addBlock(editor, "cms-form-two-column", {
    label: "Two-column fields",
    category: forms,
    attributes: { class: "fa fa-columns" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-two-column"],
  });

  addBlock(editor, "cms-form-email-field", {
    label: "Email field",
    category: forms,
    attributes: { class: "fa fa-at" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-email-field"],
  });

  addBlock(editor, "cms-form-phone-field", {
    label: "Phone field",
    category: forms,
    attributes: { class: "fa fa-phone" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-phone-field"],
  });

  addBlock(editor, "cms-form-date-field", {
    label: "Date field",
    category: forms,
    attributes: { class: "fa fa-calendar-day" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-date-field"],
  });

  addBlock(editor, "cms-form-file-field", {
    label: "File upload",
    category: forms,
    attributes: { class: "fa fa-cloud-arrow-up" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-file-field"],
  });

  addBlock(editor, "cms-form-checkbox-group", {
    label: "Checkbox group",
    category: forms,
    attributes: { class: "fa fa-square-check" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-checkbox-group"],
  });

  addBlock(editor, "cms-form-submit-row", {
    label: "Submit + reset",
    category: forms,
    attributes: { class: "fa fa-paper-plane" },
    content: FOUNDATION_BLOCK_STYLES["cms-form-submit-row"],
  });
};