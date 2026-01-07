import { useRequiredUser } from "@/context/AuthProvider";
import { getStatSpreadSchemaFromCampaign, updateStatSpreadSchemaForCampaign } from "@/services/server/campaigns";
import { useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";

export default function ConfigureCampaignModal({ campaignID }: { campaignID: string }) {
  // Skills schema
  const user = useRequiredUser();
  const [token, setToken] = useState('');
  const { control, register, handleSubmit } = useForm();
  const { fields, append, replace, remove } = useFieldArray({
    control,
    name: "stats",
    rules: {
      minLength: 1,
      maxLength: 10
    }
  })

  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (loaded) return;
    const e = async () => {
      const thisToken = await user.getIdToken();
      setToken(thisToken);
      const statSpreadSchema = await getStatSpreadSchemaFromCampaign(thisToken, campaignID);
      const initialStats = statSpreadSchema.map((stat: any) => ({
        statName: stat.statName,
        statDefaultValue: stat.statDefaultValue,
      }))
      replace(initialStats);
    }
    setLoaded(true);
    e();
  }, [])

  // TODO: better errors?
  const onSubmit = (data: any) => {
    try {
      console.log(token)
      updateStatSpreadSchemaForCampaign(token, campaignID, data.stats);
    } catch (e) {
      console.error("configure-campaign.tsx: ", e);
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <ul>
        {fields.map((item, index) => (
          <li key={item.id}>
            <input {...register(`stats.${index}.statName` as const)} />
            <input {...register(`stats.${index}.statDefaultValue` as const)} />
            <button type="button" onClick={() => remove(index)}>Remove</button>
          </li>
        ))}
      </ul>
      <div className="flex space-x-10">
        <button
          type="button"
          onClick={() => append({ statName: "", statDefaultValue: 0 })}
          className="cursor-pointer border"
        >
          Add new stat
        </button>
        <button type="submit" className="cursor-pointer border">
          Save
        </button>

      </div>
    </form>
  );
}
