export function WelcomePanel() {
  return (
    <div className="max-w-4xl">
      <p className="text-4xl font-semibold tracking-normal text-white sm:text-5xl">
        Hi there!
      </p>
      <h1 className="mt-12 max-w-5xl text-5xl font-bold tracking-normal text-white sm:text-6xl lg:text-7xl">
        What would you like to know?
      </h1>
      <p className="mt-10 max-w-3xl text-3xl leading-snug text-blue-100/72 sm:text-4xl">
        Use one of the most common prompts below
        <br />
        or ask your own question
      </p>
    </div>
  );
}
