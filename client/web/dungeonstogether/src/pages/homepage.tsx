/**
 * Public facing page for platform 
 */
export default function HomePage() {
  return (
    <>
      <div className="justify-center bg-(--theme-background1) w-full min-h-screen text-white text-center">
        <h1 className="text-white p-10 font-dm-sans">
          Play Dungeons and Dragons with friends
        </h1>
        <h1 className="text-white p-10 font-dm-sans text-4xl">
          Set up, organize, and customize campaigns
        </h1>
        {/* <h1 className="text-white p-10 font-dm-sans text-4xl"> */}
        {/*   Create character sheets for campaigns */}
        {/* </h1> */}
        <div className="flex justify-center">
          <img src="https://imgs.xkcd.com/comics/actual_progress.png" alt="xkcd 2797" />
        </div>
      </div>
    </>
  )
}
