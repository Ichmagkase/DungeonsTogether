import { Link } from "react-router-dom";

export default function CreateCampaignCard() {
  return (
    <div className="border">
      <Link to="/create-campaign">
        Create a new Campaign
      </Link>
    </div>
  )
}
