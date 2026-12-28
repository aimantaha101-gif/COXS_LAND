export interface TeamStanding { teamId:string; alivePlayers:number; objectiveScore:number; food:number; water:number; eliminated:boolean; }
export type MatchEndReason = "last_team_standing"|"time_limit"|"decisive_objective";
export interface MatchWinnerResult { ended:boolean; reason?:MatchEndReason; winningTeamIds:string[]; winningPlayerCount:number; standings:TeamStanding[]; }

/** Team-based victory: every surviving member of the last team wins together. */
export function evaluateTeamVictory(teams:readonly TeamStanding[], elapsedSeconds:number, selectedDurationMinutes:number):MatchWinnerResult {
 const alive=teams.filter(t=>!t.eliminated && t.alivePlayers>0);
 const duration=Math.max(10,Math.min(20,Math.round(selectedDurationMinutes)))*60;
 if(alive.length===1 && elapsedSeconds>=600) {
   return {ended:true,reason:"last_team_standing",winningTeamIds:[alive[0].teamId],winningPlayerCount:alive[0].alivePlayers,standings:[...teams]};
 }
 if(elapsedSeconds>=duration) {
   const ranked=[...alive].sort((a,b)=>b.alivePlayers-a.alivePlayers || b.objectiveScore-a.objectiveScore || (b.food+b.water)-(a.food+a.water));
   const top=ranked[0];
   const winners=top ? ranked.filter(t=>t.alivePlayers===top.alivePlayers && t.objectiveScore===top.objectiveScore && (t.food+t.water)===(top.food+top.water)) : [];
   return {ended:true,reason:"time_limit",winningTeamIds:winners.map(t=>t.teamId),winningPlayerCount:winners.reduce((n,t)=>n+t.alivePlayers,0),standings:[...teams]};
 }
 return {ended:false,winningTeamIds:[],winningPlayerCount:0,standings:[...teams]};
}
export const TEAM_SURVIVAL_RULES={
  maxTeams:5,playersPerTeam:2,maxParticipants:10,
  victory:"last_surviving_team",
  allLivingMembersOfWinningTeamWin:true,
  soloTeamPlayerCanWin:true,
  matchCanEndAfterMinute10WhenOnlyOneTeamRemains:true,
  timeLimitUsesSurvivalThenObjectiveThenFoodAndWater:true,
  foodAndWaterAreSurvivalResources:true,
  starvationAndDehydrationCanEliminatePlayers:true,
  eliminatedPlayersCannotReturnToTheSameMatch:true,
  friendlyFireDisabledByDefault:true
} as const;
