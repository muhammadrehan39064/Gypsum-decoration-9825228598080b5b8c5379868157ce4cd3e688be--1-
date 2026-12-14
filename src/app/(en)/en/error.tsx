'use client';
export default function ErrorPage({ reset }: { reset: () => void }) { return <section className="container empty-state" role="alert"><h1>This page could not load.</h1><p>Please try again.</p><button type="button" className="button" onClick={reset}>Try again</button></section>; }
