export interface TicketStats {
  countOpenTickets:number;
  countInProgressTickets:number;
  countResolvedTickets:number;
  ticketsByDivision:Record<string, number>;
  ticketsByStatus:Record<string, number>;
  monthlyAvgResolutionTimeHours:Record<string, number>;
  dailyAvgResolutionTimeHours:Record<string, number>;
  monthlyCreations:Record<string, number>;
  monthlyClosures:Record<string, number>;
  dailyCreations:Record<string, number>;
  dailyClosures:Record<string, number>;
}
