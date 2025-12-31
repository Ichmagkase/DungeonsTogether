/**
 * Public facing page for platform 
 */
export default function HomePage() {
  return (
    <>
      <div className="justify-center bg-(--theme-background1) w-full min-h-screen text-white text-center">
        <p className="text-white p-10 font-dm-sans text-4xl">
          Under Construction, check back soon!
        </p>
        <div className="flex justify-center">
          <img src="https://imgs.xkcd.com/comics/actual_progress.png" alt="xkcd 2797" />
        </div>
      </div>
    </>
  )
}
