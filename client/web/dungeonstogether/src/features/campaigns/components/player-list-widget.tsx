import { useRequiredUser } from "@/context/AuthProvider";
import { getPlayers, type Player } from "@/services/server/players";
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom";

export default function PlayerListWidget() {
  const [playerList, setPlayerList] = useState<Player[]>([]);
  const [error, setError] = useState("")
  const user = useRequiredUser();
  const params = useParams();

  useEffect(() => {
    const e = async () => {
      try {
        console.log("testing")
        const campaignID = params.id;
        if (!campaignID) {
          console.error("Unable to get campaignID")
          return;
        }
        const token = await user.getIdToken();
        setPlayerList(await getPlayers(token, campaignID))
      } catch (e) {
        console.error(e);
        setError("Error getting players")
      }
    }
    e();
  }, [])

  return (
    <div>
      {!error && (
        playerList.map((player: Player) => (
          <div key={player.playerID}>
            <h3>{player.playerName}</h3>
          </div>
        ))
      )}
    </div>
  )
}
