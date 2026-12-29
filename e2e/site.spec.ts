import { expect, test, type Page } from "@playwright/test";

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));
  return errors;
}

test("loads the home page with compiled styles and no browser errors", async ({ page }) => {
  const errors = trackErrors(page);

  await page.goto("/");

  await expect(page.getByRole("heading", { level: 1, name: /Compiled CSS Lab/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Explorar componentes/ })).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Tres demos, dos generaciones de APIs" }),
  ).toBeVisible();
  await expect(page.getByText("Caja con borde rojo")).toBeVisible();
  await expect(page.getByRole("button", { name: "Styled button" })).toBeVisible();

  const styledButtonColor = await page
    .getByRole("button", { name: "Styled button" })
    .evaluate((element) => getComputedStyle(element).color);
  expect(styledButtonColor).toBe("rgb(128, 0, 128)");

  const cssPropColor = await page
    .getByText("CSS prop", { exact: true })
    .last()
    .evaluate((element) => getComputedStyle(element).borderColor);
  expect(cssPropColor).toBe("rgb(0, 0, 255)");

  const styleCount = await page.locator("style[data-cmpld]").count();
  expect(styleCount).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test("navigates across the four routes from the header", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");

  const nav = page.getByRole("navigation", { name: "Navegación principal" });

  await nav.getByRole("link", { name: "Componentes", exact: true }).click();
  await expect(page).toHaveURL(/\/componentes$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Componentes hechos con Compiled" }),
  ).toBeVisible();
  await expect(nav.getByRole("link", { name: "Componentes", exact: true })).toHaveAttribute(
    "aria-current",
    "page",
  );

  await nav.getByRole("link", { name: "Laboratorio", exact: true }).click();
  await expect(page).toHaveURL(/\/laboratorio$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Laboratorio de tokens" }),
  ).toBeVisible();

  await nav.getByRole("link", { name: "Cómo funciona", exact: true }).click();
  await expect(page).toHaveURL(/\/como-funciona$/);
  await expect(
    page.getByRole("heading", { level: 1, name: "Cómo funciona Compiled en Next.js 16" }),
  ).toBeVisible();

  await nav.getByRole("link", { name: "Inicio", exact: true }).click();
  await expect(page).toHaveURL(/\/$/);
  await expect(page.getByRole("heading", { level: 1, name: /Compiled CSS Lab/i })).toBeVisible();
  expect(errors).toEqual([]);
});

test("interacts with the component gallery", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/componentes");

  await page.getByRole("button", { name: "Acción principal" }).click();
  await page.getByRole("button", { name: "Acción principal" }).click();
  await expect(page.getByTestId("button-counter")).toHaveText("Pulsado 2 veces.");

  await page.getByRole("button", { name: "Resaltar panel" }).click();
  await expect(page.getByTestId("composition-demo")).toHaveAttribute("data-highlighted", "true");

  await page.getByRole("button", { name: "Enviar" }).click();
  await expect(page.getByText("Escribe al menos 2 caracteres")).toBeVisible();
  await expect(page.getByText("Introduce un email válido")).toBeVisible();

  await page.locator("#showcase-name").fill("Ada Lovelace");
  await page.locator("#showcase-email").fill("ada@ejemplo.com");
  await page.getByRole("button", { name: "Enviar" }).click();
  await expect(page.getByText("Formulario enviado. Gracias, Ada Lovelace.")).toBeVisible();

  const notifications = page.getByRole("switch", { name: "Notificaciones" });
  await notifications.click();
  await expect(notifications).toHaveAttribute("aria-checked", "false");
  await expect(page.getByText("Las notificaciones están desactivadas.")).toBeVisible();

  await page.getByRole("tab", { name: "Tokens" }).click();
  await expect(page.getByText(/cambiar el acento/)).toBeVisible();
  await page.getByRole("tab", { name: "Tokens" }).focus();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Accesibilidad" })).toHaveAttribute(
    "aria-selected",
    "true",
  );
  await expect(page.getByText(/Usa las flechas izquierda/)).toBeVisible();

  await page.getByRole("button", { name: "Abrir dialog" }).click();
  const dialog = page.getByRole("dialog", { name: "Confirmar acción" });
  await expect(dialog).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();

  await page.getByRole("button", { name: "Abrir dialog" }).click();
  await dialog.getByRole("button", { name: "Confirmar" }).click();
  await expect(page.getByText("Acción confirmada en el dialog.")).toBeVisible();

  await page.getByRole("button", { name: "¿Qué es una clase atómica?" }).focus();
  await expect(page.getByRole("tooltip")).toBeVisible();

  const details = page.locator("details").first();
  await details.locator("summary").click();
  await expect(details).toHaveJSProperty("open", true);

  expect(errors).toEqual([]);
});

test("persists and resets the lab settings and theme", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/laboratorio");
  await expect(page.getByText("Preferencias cargadas")).toBeVisible();

  await page.getByRole("button", { name: "Oscuro", exact: true }).click();
  await expect(page.getByRole("button", { name: "Oscuro", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByTestId("preview-mode")).toHaveText("Modo activo: Oscuro");
  await expect
    .poll(() =>
      page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue("--bg").trim(),
      ),
    )
    .toBe("#0d0c14");

  await page.getByRole("button", { name: "Púrpura", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-accent", "purple");
  await expect
    .poll(() =>
      page.evaluate(() =>
        getComputedStyle(document.documentElement).getPropertyValue("--accent").trim(),
      ),
    )
    .toBe("#a78bfa");

  await page.getByRole("button", { name: "Grande", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-radius", "xl");
  await expect(page.getByTestId("meta-radius")).toHaveText("Grande · 18px");
  await expect
    .poll(() =>
      page.evaluate(
        () => getComputedStyle(document.querySelector('[data-testid="lab-preview"]')!).borderRadius,
      ),
    )
    .toBe("18px");

  await page.getByRole("button", { name: "Compacta", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("data-density", "compact");
  await expect
    .poll(() =>
      page.evaluate(
        () => getComputedStyle(document.querySelector('[data-testid="lab-preview"]')!).paddingTop,
      ),
    )
    .toBe("12px");

  const motion = page.getByRole("switch", { name: "Animaciones" });
  await motion.click();
  await expect(motion).toHaveAttribute("aria-checked", "false");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.getByTestId("meta-motion")).toHaveText("Detenido");

  const snippet = page.locator("pre code").first();
  await expect(snippet).toContainText('data-accent="purple"');
  await expect(snippet).toContainText('data-radius="xl"');
  await expect(snippet).toContainText('data-density="compact"');
  await expect(snippet).toContainText('data-motion="off"');

  await expect
    .poll(() =>
      page.evaluate(() =>
        JSON.parse(localStorage.getItem("with-compiled-css:lab-settings") ?? "null"),
      ),
    )
    .toMatchObject({
      mode: "dark",
      accent: "purple",
      radius: "xl",
      density: "compact",
      motion: false,
    });

  await page.reload();
  await expect(page.getByText("Preferencias cargadas")).toBeVisible();
  await expect(page.getByRole("button", { name: "Oscuro", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("button", { name: "Púrpura", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect
    .poll(() =>
      page.evaluate(
        () => getComputedStyle(document.querySelector('[data-testid="lab-preview"]')!).borderRadius,
      ),
    )
    .toBe("18px");

  await page.getByRole("button", { name: "Restablecer" }).click();
  await expect(page.getByRole("button", { name: "Sistema", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("button", { name: "Azul", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("button", { name: "Mediano", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("button", { name: "Cómoda", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.getByRole("switch", { name: "Animaciones" })).toHaveAttribute(
    "aria-checked",
    "true",
  );
  await expect(page.locator("html")).toHaveAttribute("data-mode", "system");
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("with-compiled-css:lab-settings")))
    .toBeNull();
  await expect(page.locator("pre code").first()).toContainText('data-accent="blue"');
  expect(errors).toEqual([]);
});

test("cycles the color mode from the header and persists it", async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto("/");

  const toggle = page.getByRole("button", { name: /Cambiar modo de color/ });
  await expect(toggle).toHaveAttribute("aria-label", /actual: sistema/i);
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: /Cambiar modo de color/ }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "system");
  expect(errors).toEqual([]);
});

test("copies the lab snippet", async ({ page, browserName }) => {
  await page.goto("/laboratorio");
  await page.getByRole("button", { name: /Copiar snippet/i }).click();

  if (browserName === "chromium") {
    await expect(page.getByText("Snippet copiado al portapapeles.")).toBeVisible();
  } else {
    await expect(page.getByTestId("copy-status")).toContainText(
      /Snippet copiado al portapapeles\.|No se pudo copiar al portapapeles/,
    );
  }
});

test("respects reduced motion preferences", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/componentes");

  const transitionDuration = await page
    .getByRole("button", { name: "Acción principal" })
    .evaluate((element) => getComputedStyle(element).transitionDuration);
  expect(Number.parseFloat(transitionDuration)).toBeLessThan(0.001);

  const animationDuration = await page
    .getByTestId("spinner-demo")
    .evaluate((element) => getComputedStyle(element).animationDuration);
  expect(Number.parseFloat(animationDuration)).toBeLessThan(0.001);
});

test("does not overflow horizontally on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });

  for (const path of ["/", "/componentes", "/laboratorio", "/como-funciona"]) {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    expect(hasOverflow, `horizontal overflow at ${path}`).toBe(false);
  }
});

test("renders compiled CSS in the server HTML of every route", async ({ request }) => {
  const routes = [
    ["/", "Compiled CSS Lab"],
    ["/componentes", "Botones y variantes"],
    ["/laboratorio", "Controles"],
    ["/como-funciona", "Pipeline"],
  ] as const;

  for (const [path, marker] of routes) {
    const response = await request.get(path);
    expect(response.ok(), path).toBe(true);
    const html = await response.text();
    expect(html, path).toContain('data-cmpld="true"');
    expect(html, path).toContain('class="_');
    expect(html, path).toContain(marker);
  }
});

test("shows the not-found page for unknown routes", async ({ page }) => {
  const response = await page.goto("/ruta-que-no-existe");
  expect(response?.status()).toBe(404);
  await expect(
    page.getByRole("heading", { level: 1, name: "Esta página no existe" }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver componentes" })).toHaveAttribute(
    "href",
    "/componentes",
  );
});
