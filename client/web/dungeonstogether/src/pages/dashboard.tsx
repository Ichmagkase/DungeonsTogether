import CampaignCardsWidget from "@/features/campaigns/components/campaigns-widget";

// interface UserProps {
//   token: string,
//   userID: string
// }
/**
 * Private user-specific dashboard
 */
export default function Dashboard() {
  // const user = useRequiredUser();

  // useEffect(() => {
  //   // do some auth shit in here
  //   const verifyUser = async () => {
  //     const token = await user.getIdToken();
  //   }
  //
  //   // verifyUser();
  // }, [])
  //
  return (
    <div className="bg-(--theme-background1) w-screen min-h-screen flex flex-row p-5">
      <CampaignCardsWidget />
    </div>
  )
}
