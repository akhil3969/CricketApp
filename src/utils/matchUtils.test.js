import { getTeams } from './matchUtils';

describe('getTeams', () => {
    it('gives each team its own logo and score, even when CricAPI orders them differently', () => {
        const match = {
            teams: ['India', 'Australia'],
            // teamInfo and score are not in the same order as `teams`
            teamInfo: [
                { name: 'Australia', shortname: 'AUS', img: 'aus.png' },
                { name: 'India', shortname: 'IND', img: 'ind.png' },
            ],
            score: [
                { inning: 'Australia Inning 1', r: 250, w: 8, o: 50 },
                { inning: 'India Inning 1', r: 251, w: 4, o: 47.2 },
            ],
        };

        expect(getTeams(match)).toEqual([
            { name: 'India', shortname: 'IND', img: 'ind.png', score: { r: 251, w: 4, o: 47.2 } },
            { name: 'Australia', shortname: 'AUS', img: 'aus.png', score: { r: 250, w: 8, o: 50 } },
        ]);
    });

    it('handles matches that have not started (no teamInfo or score)', () => {
        const [first, second] = getTeams({ teams: ['Nepal', 'Oman'] });

        expect(first.shortname).toBe('Nepal');
        expect(first.score).toBeNull();
        expect(second.shortname).toBe('Oman');
        expect(first.img).toBeTruthy();
    });

    it('uses the latest innings for Test matches', () => {
        const [team] = getTeams({
            teams: ['England'],
            score: [
                { inning: 'England Inning 1', r: 300, w: 10, o: 90 },
                { inning: 'England Inning 2', r: 120, w: 3, o: 35 },
            ],
        });

        expect(team.score).toEqual({ r: 120, w: 3, o: 35 });
    });
});
