import { useRequiredUser } from "@/context/AuthProvider";
import { createCampaignInviteCode } from "@/services/server/campaigns";
import { useState } from "react";

export default function InviteCode({ campaignID }: { campaignID: string }) {
  const [clicked, setClicked] = useState(false);
  const [code, setCode] = useState({
    inviteCode: "",
  });

  const user = useRequiredUser();

  const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    const token = await user.getIdToken();
    setClicked(true);
    const campaignCode = await createCampaignInviteCode(token, campaignID)

    setCode({
      inviteCode: campaignCode.inviteCode,
    });
  }

  return (
    <div className="content-center">
      {!clicked && (
        <button onClick={handleClick} className="cursor-pointer bg-(--theme-contrast) p-3">
          Invite to Campaign
        </button>
      )}
      {clicked && (
        <div>
          <p>
            Invite code: {code.inviteCode}
          </p>
        </div>
      )}
    </div>
  )
}
