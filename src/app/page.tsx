export default function Home() {
  return (
    <main className="flex-1 p-8 max-w-5xl mx-auto w-full">
      <header className="mb-12">
        <h1 className="font-headline text-4xl font-bold mb-2">
          Design System Preview
        </h1>
        <p className="font-body text-on-surface-variant text-lg">
          Story 1.2 — Design Token Verification
        </p>
      </header>

      {/* Typography */}
      <section className="mb-12">
        <h2 className="font-headline text-2xl font-bold mb-6 gold-underline inline-block">
          Typography
        </h2>
        <div className="grid gap-6 mt-4">
          <div className="p-6 bg-surface-container-low rounded-md">
            <p className="text-sm font-mono text-on-surface-variant mb-2">
              font-headline (Space Grotesk)
            </p>
            <p className="font-headline text-3xl">
              The quick brown fox jumps over the lazy dog
            </p>
          </div>
          <div className="p-6 bg-surface-container-low rounded-md">
            <p className="text-sm font-mono text-on-surface-variant mb-2">
              font-body (Manrope)
            </p>
            <p className="font-body text-3xl">
              The quick brown fox jumps over the lazy dog
            </p>
          </div>
          <div className="p-6 bg-surface-container-low rounded-md">
            <p className="text-sm font-mono text-on-surface-variant mb-2">
              font-label (Space Grotesk)
            </p>
            <p className="font-label text-3xl">
              The quick brown fox jumps over the lazy dog
            </p>
          </div>
          <div className="p-6 bg-surface-container-low rounded-md">
            <p className="text-sm font-mono text-on-surface-variant mb-2">
              font-mono (Courier Prime)
            </p>
            <p className="font-mono text-3xl">
              The quick brown fox jumps over the lazy dog
            </p>
          </div>
        </div>
      </section>

      {/* Color Swatches */}
      <section className="mb-12">
        <h2 className="font-headline text-2xl font-bold mb-6 gold-underline inline-block">
          Color Tokens
        </h2>

        {/* Primary */}
        <div className="mt-4 mb-8">
          <h3 className="font-label text-lg font-medium mb-3">Primary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <ColorSwatch color="bg-primary" label="primary" textClass="text-on-primary" />
            <ColorSwatch color="bg-primary-container" label="primary-container" textClass="text-on-primary-container" />
            <ColorSwatch color="bg-primary-fixed" label="primary-fixed" textClass="text-on-primary-fixed" />
            <ColorSwatch color="bg-primary-fixed-dim" label="primary-fixed-dim" textClass="text-on-primary-fixed" />
          </div>
        </div>

        {/* Secondary */}
        <div className="mb-8">
          <h3 className="font-label text-lg font-medium mb-3">Secondary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <ColorSwatch color="bg-secondary" label="secondary" textClass="text-on-secondary" />
            <ColorSwatch color="bg-secondary-container" label="secondary-container" textClass="text-on-secondary-container" />
            <ColorSwatch color="bg-secondary-fixed" label="secondary-fixed" textClass="text-on-secondary-fixed" />
            <ColorSwatch color="bg-secondary-fixed-dim" label="secondary-fixed-dim" textClass="text-on-secondary-fixed" />
          </div>
        </div>

        {/* Tertiary */}
        <div className="mb-8">
          <h3 className="font-label text-lg font-medium mb-3">Tertiary</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <ColorSwatch color="bg-tertiary" label="tertiary" textClass="text-on-tertiary" />
            <ColorSwatch color="bg-tertiary-container" label="tertiary-container" textClass="text-on-tertiary-container" />
            <ColorSwatch color="bg-tertiary-fixed" label="tertiary-fixed" textClass="text-on-tertiary-fixed" />
            <ColorSwatch color="bg-tertiary-fixed-dim" label="tertiary-fixed-dim" textClass="text-on-tertiary-fixed" />
          </div>
        </div>

        {/* Surface Hierarchy */}
        <div className="mb-8">
          <h3 className="font-label text-lg font-medium mb-3">
            Surface Hierarchy
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <ColorSwatch color="bg-surface-container-lowest" label="lowest" textClass="text-on-surface" border />
            <ColorSwatch color="bg-surface-container-low" label="low" textClass="text-on-surface" border />
            <ColorSwatch color="bg-surface-container" label="container" textClass="text-on-surface" border />
            <ColorSwatch color="bg-surface-container-high" label="high" textClass="text-on-surface" border />
            <ColorSwatch color="bg-surface-container-highest" label="highest" textClass="text-on-surface" border />
          </div>
        </div>

        {/* Error & Outline */}
        <div className="mb-8">
          <h3 className="font-label text-lg font-medium mb-3">
            Error & Outline
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <ColorSwatch color="bg-error" label="error" textClass="text-on-error" />
            <ColorSwatch color="bg-error-container" label="error-container" textClass="text-on-error-container" />
            <ColorSwatch color="bg-outline" label="outline" textClass="text-white" />
            <ColorSwatch color="bg-outline-variant" label="outline-variant" textClass="text-on-surface" />
          </div>
        </div>
      </section>

      {/* Custom Utilities */}
      <section className="mb-12">
        <h2 className="font-headline text-2xl font-bold mb-6 gold-underline inline-block">
          Custom Utilities
        </h2>
        <div className="grid gap-6 mt-4">
          {/* Paper Texture */}
          <div className="relative h-32 rounded-md overflow-hidden border border-outline-variant">
            <div className="absolute inset-0 paper-texture"></div>
            <div className="relative z-10 flex items-center justify-center h-full">
              <code className="font-mono text-sm bg-surface-container px-3 py-1 rounded">
                paper-texture
              </code>
            </div>
          </div>

          {/* Coordinate Grid */}
          <div className="relative h-32 rounded-md overflow-hidden border border-outline-variant">
            <div className="absolute inset-0 coordinate-grid"></div>
            <div className="relative z-10 flex items-center justify-center h-full">
              <code className="font-mono text-sm bg-surface-container px-3 py-1 rounded">
                coordinate-grid
              </code>
            </div>
          </div>

          {/* Vellum */}
          <div className="relative h-32 rounded-md overflow-hidden border border-outline-variant bg-primary">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="vellum px-8 py-4 rounded-md">
                <code className="font-mono text-sm">
                  vellum (translucent overlay)
                </code>
              </div>
            </div>
          </div>

          {/* Stamp Shadow */}
          <div className="flex items-center justify-center h-32">
            <div className="stamp-shadow bg-surface-container-lowest px-8 py-4 rounded-md">
              <code className="font-mono text-sm">stamp-shadow</code>
            </div>
          </div>

          {/* Passport Gradient */}
          <div className="h-32 rounded-md overflow-hidden passport-gradient flex items-center justify-center">
            <code className="font-mono text-sm text-on-primary">
              passport-gradient
            </code>
          </div>

          {/* Ghost Border */}
          <div className="flex items-center justify-center h-32">
            <div className="ghost-border px-8 py-4 rounded-md bg-surface-container-low">
              <code className="font-mono text-sm">ghost-border</code>
            </div>
          </div>

          {/* Gold Underline */}
          <div className="flex items-center justify-center h-32">
            <span className="gold-underline font-headline text-xl">
              gold-underline text decoration
            </span>
          </div>
        </div>
      </section>

      {/* Background & Text Verification */}
      <section className="mb-12">
        <h2 className="font-headline text-2xl font-bold mb-6 gold-underline inline-block">
          Base Styles Verification
        </h2>
        <div className="grid gap-4 mt-4">
          <div className="p-4 bg-surface-container-low rounded-md font-mono text-sm">
            <p>
              Background: <span className="font-bold">bg-background</span> =
              #faf9f5 (beige)
            </p>
            <p>
              Text: <span className="font-bold">text-on-surface</span> =
              #1b1c1a (dark)
            </p>
            <p>
              Border radius:{" "}
              <span className="font-bold">rounded = 0.125rem (2px)</span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

function ColorSwatch({
  color,
  label,
  textClass,
  border,
}: {
  color: string;
  label: string;
  textClass: string;
  border?: boolean;
}) {
  return (
    <div
      className={`${color} ${textClass} p-4 rounded-md ${border ? "border border-outline-variant" : ""}`}
    >
      <p className="text-xs font-mono leading-tight">{label}</p>
    </div>
  );
}
