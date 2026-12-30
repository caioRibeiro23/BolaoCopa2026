import TitlePage from "@/src/components/ui/titlepage";
import HistoryTable from "@/src/components/Stats/History/historyTable";
import ProgressTable from "@/src/components/Stats/Progress/progressTable";
import { createClient } from "@/src/lib/supabase/server";
import { redirect } from "next/navigation";
import ProfileSection from "@/src/components/ProfileSection/profileSection";

export default async function StatsPage() {
    const supabase = await createClient();

    const { data: { user }, error } = await supabase.auth.getUser();

    if (error || !user) {
        redirect("/login");
    }
    return(
        <div className="flex w-full flex-col gap-8 bg-creme px-8 py-16 text-tinta md:px-14 md:py-16">
            <TitlePage title="Minhas Estatísticas"/>
            {/* <GeneralTable userId={user.id}/>
            <ChampionshipTable userId={user.id}/> */}
            <ProfileSection userId={user.id} />
            <ProgressTable userId={user.id}/>
            <HistoryTable userId={user.id}/>
        </div>
    )
}