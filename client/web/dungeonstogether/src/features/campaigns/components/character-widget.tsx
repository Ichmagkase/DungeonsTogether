import { Link } from "react-router-dom"

export default function CharacterWidget() {
  return (
    <div>
      <Link to="/campaign/{campaignID}/create-character" className="border border-white cursor-pointer">
        Create Character
      </Link>
    </div>
  )
}
