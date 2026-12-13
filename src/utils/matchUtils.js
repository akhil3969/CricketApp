const FALLBACK_TEAM_IMG =
    'https://t3.ftcdn.net/jpg/02/02/27/68/360_F_202276862_Bl20MC12CxPZAr781Sctf37otHIwSvBU.jpg';

/**
 * Turns a CricAPI match into a list of two teams with their own logo and score.
 *
 * CricAPI lists `teamInfo` and `score` in their own order (score is ordered by
 * innings, not by team), so we match both to the team by name instead of index.
 */
export function getTeams(match) {
    const teamNames = match.teams || [];

    return teamNames.map((name) => {
        const info = match.teamInfo?.find((t) => t.name === name);
        const innings = (match.score || []).filter((s) =>
            s.inning?.toLowerCase().startsWith(name.toLowerCase())
        );
        const latest = innings[innings.length - 1];

        return {
            name,
            shortname: info?.shortname || name,
            img: info?.img || FALLBACK_TEAM_IMG,
            score: latest ? { r: latest.r, w: latest.w, o: latest.o } : null,
        };
    });
}

export function formatMatchDate(dateTimeGMT) {
    if (!dateTimeGMT) return '';
    // CricAPI sends GMT times without a "Z", so add it to read them as UTC.
    const iso = dateTimeGMT.endsWith('Z') ? dateTimeGMT : `${dateTimeGMT}Z`;
    return new Date(iso).toLocaleString();
}
