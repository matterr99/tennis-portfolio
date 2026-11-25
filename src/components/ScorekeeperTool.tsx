import React, { useState, useEffect, useRef } from 'react';
import { Language } from '../data/articlesData';
import { ArrowLeft, RotateCcw, Download, BarChart2, Plus, Minus, Check, X } from 'lucide-react';

interface TeamStats {
  points: number;
  games: number;
  sets: number;
  totalWon: number;
  r1: number; // 0-4 touches
  r2: number; // 5-8 touches
  r3: number; // 9+ touches
  winners: number;
  unforced: number;
  forced: number;
  fh: number;
  bh: number;
  serveIn: number;
  totalServes: number;
  aces: number;
  doubleFaults: number;
}

interface MomentumNode {
  pointIndex: number;
  player: string;
  actionType: string;
  scoreSnapshot: string;
  netMomentum: number;
  milestone: 'Set' | 'Break' | null;
  winnerTeam: 1 | 2;
}

interface HistorySnapshot {
  t1: TeamStats;
  t2: TeamStats;
  currentServer: 1 | 2 | 3 | 4;
  activeServeType: 'First' | 'Second';
  isTiebreak: boolean;
  logText: string;
}

const INITIAL_TEAM_STATS: TeamStats = {
  points: 0,
  games: 0,
  sets: 0,
  totalWon: 0,
  r1: 0,
  r2: 0,
  r3: 0,
  winners: 0,
  unforced: 0,
  forced: 0,
  fh: 0,
  bh: 0,
  serveIn: 0,
  totalServes: 0,
  aces: 0,
  doubleFaults: 0
};

const SCORE_MAP = ['0', '15', '30', '40', 'A'];

interface ScorekeeperToolProps {
  mode: 'simple' | 'complex';
  lang: Language;
  onBack: () => void;
}

export const ScorekeeperTool: React.FC<ScorekeeperToolProps> = ({
  mode,
  lang,
  onBack
}) => {
  const isEs = lang === 'es';
  const isComplex = mode === 'complex';

  const [matchMode, setMatchMode] = useState<'singles' | 'doubles'>('singles');
  const [matchFormat, setMatchFormat] = useState<'standard' | 'short' | 'pro' | 'tiebreak7' | 'tiebreak10'>('standard');
  const [ruleNoAd, setRuleNoAd] = useState<boolean>(false);

  const [p1aName, setP1aName] = useState(isEs ? 'Jugador 1' : 'Player 1');
  const [p1bName, setP1bName] = useState(isEs ? 'Pareja 1' : 'Partner 1');
  const [p2aName, setP2aName] = useState(isEs ? 'Jugador 2' : 'Player 2');
  const [p2bName, setP2bName] = useState(isEs ? 'Pareja 2' : 'Partner 2');

  const [currentServer, setCurrentServer] = useState<1 | 2 | 3 | 4>(1);
  const [activeServeType, setActiveServeType] = useState<'First' | 'Second'>('First');
  const [isTiebreak, setIsTiebreak] = useState<boolean>(false);
  const [liveRallyCount, setLiveRallyCount] = useState<number>(0);

  const [t1, setT1] = useState<TeamStats>({ ...INITIAL_TEAM_STATS });
  const [t2, setT2] = useState<TeamStats>({ ...INITIAL_TEAM_STATS });
  const [pointHistory, setPointHistory] = useState<HistorySnapshot[]>([]);
  const [momentumTimeline, setMomentumTimeline] = useState<MomentumNode[]>([]);

  const [activeBottomTab, setActiveBottomTab] = useState<'match-stats' | 'shot-stats' | 'match-log'>('match-stats');
  const [showResetConfirm, setShowResetConfirm] = useState<boolean>(false);
  const [showReportModal, setShowReportModal] = useState<boolean>(false);

  // Point Flow Modal State (Used when mode === 'complex')
  const [pointModalSide, setPointModalSide] = useState<1 | 2 | null>(null);
  const [selectedOutcome, setSelectedOutcome] = useState<'Winner' | 'Unforced Error' | 'Forced Error' | 'Double Fault' | ''>('');
  const [selectedActor, setSelectedActor] = useState<1 | 2 | 3 | 4>(1);
  const [selectedSide, setSelectedSide] = useState<'Forehand' | 'Backhand' | ''>('');
  const [selectedStroke, setSelectedStroke] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [selectedErrorDir, setSelectedErrorDir] = useState<string>('');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modalCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const getPlayerName = (num: 1 | 2 | 3 | 4) => {
    if (num === 1) return p1aName || (isEs ? 'Jugador 1' : 'Player 1');
    if (num === 2) return p1bName || (isEs ? 'Pareja 1' : 'Partner 1');
    if (num === 3) return p2aName || (isEs ? 'Jugador 2' : 'Player 2');
    return p2bName || (isEs ? 'Pareja 2' : 'Partner 2');
  };

  const getTeamLabel = (side: 1 | 2) => {
    if (matchMode === 'singles') {
      return side === 1 ? getPlayerName(1) : getPlayerName(3);
    }
    return side === 1
      ? isEs ? 'Equipo 1' : 'Team 1'
      : isEs ? 'Equipo 2' : 'Team 2';
  };

  const getNextServer = (srv: 1 | 2 | 3 | 4): 1 | 2 | 3 | 4 => {
    if (matchMode === 'singles') {
      return srv === 1 ? 3 : 1;
    }
    const order: (1 | 2 | 3 | 4)[] = [1, 3, 2, 4];
    const idx = order.indexOf(srv);
    return order[(idx + 1) % 4];
  };

  const formatScoreDisplay = (s1: TeamStats, s2: TeamStats, tb: boolean) => {
    if (tb) {
      return { p1: String(s1.points), p2: String(s2.points) };
    }
    if (s1.points >= 3 && s2.points >= 3) {
      if (s1.points === s2.points) return { p1: '40', p2: '40' };
      if (s1.points > s2.points) return { p1: 'A', p2: '40' };
      return { p1: '40', p2: 'A' };
    }
    return {
      p1: SCORE_MAP[Math.min(s1.points, 3)],
      p2: SCORE_MAP[Math.min(s2.points, 3)]
    };
  };

  const processPointOutcome = (
    winningTeam: 1 | 2,
    logText: string,
    metrics: {
      outcome: string;
      actor: 1 | 2 | 3 | 4;
      side?: string;
      rally: number;
      isAce?: boolean;
      isDoubleFault?: boolean;
    }
  ) => {
    const nextT1: TeamStats = { ...t1 };
    const nextT2: TeamStats = { ...t2 };

    setPointHistory((prev) => [
      ...prev,
      {
        t1: { ...t1 },
        t2: { ...t2 },
        currentServer,
        activeServeType,
        isTiebreak,
        logText
      }
    ]);

    const serverTeam: 1 | 2 = currentServer === 1 || currentServer === 2 ? 1 : 2;
    const srvStats = serverTeam === 1 ? nextT1 : nextT2;

    if (!metrics.isDoubleFault) {
      srvStats.totalServes += 1;
      if (activeServeType === 'First') {
        srvStats.serveIn += 1;
      }
    } else {
      srvStats.totalServes += 1;
      srvStats.doubleFaults += 1;
    }

    if (metrics.isAce) {
      srvStats.aces += 1;
    }

    const scorer = winningTeam === 1 ? nextT1 : nextT2;
    const opponent = winningTeam === 1 ? nextT2 : nextT1;
    const actorSide: 1 | 2 = metrics.actor === 1 || metrics.actor === 2 ? 1 : 2;
    const actorStats = actorSide === 1 ? nextT1 : nextT2;

    scorer.points += 1;
    scorer.totalWon += 1;

    if (metrics.outcome === 'Winner') actorStats.winners += 1;
    if (metrics.outcome === 'Unforced Error') actorStats.unforced += 1;
    if (metrics.outcome === 'Forced Error') actorStats.forced += 1;
    if (metrics.side === 'Forehand') actorStats.fh += 1;
    if (metrics.side === 'Backhand') actorStats.bh += 1;

    if (metrics.rally <= 4) scorer.r1 += 1;
    else if (metrics.rally <= 8) scorer.r2 += 1;
    else scorer.r3 += 1;

    const prevGamesT1 = t1.games;
    const prevGamesT2 = t2.games;
    const prevSetsT1 = t1.sets;
    const prevSetsT2 = t2.sets;

    let nextServer = currentServer;
    let nextIsTiebreak = isTiebreak;

    if (matchFormat === 'tiebreak7' || matchFormat === 'tiebreak10') {
      const targetPts = matchFormat === 'tiebreak7' ? 7 : 10;
      if (scorer.points >= targetPts && scorer.points - opponent.points >= 2) {
        scorer.sets += 1;
        nextT1.points = 0;
        nextT2.points = 0;
      } else if ((nextT1.points + nextT2.points) % 2 === 1) {
        nextServer = getNextServer(currentServer);
      }
    } else if (isTiebreak) {
      if (scorer.points >= 7 && scorer.points - opponent.points >= 2) {
        scorer.games += 1;
        scorer.sets += 1;
        nextT1.points = 0;
        nextT2.points = 0;
        nextT1.games = 0;
        nextT2.games = 0;
        nextIsTiebreak = false;
        nextServer = getNextServer(currentServer);
      } else if ((nextT1.points + nextT2.points) % 2 === 1) {
        nextServer = getNextServer(currentServer);
      }
    } else {
      let gameWon = false;
      if (ruleNoAd && scorer.points === 4) {
        gameWon = true;
      } else if (!ruleNoAd && scorer.points >= 4 && scorer.points - opponent.points >= 2) {
        gameWon = true;
      } else if (!ruleNoAd && scorer.points >= 3 && opponent.points >= 3 && scorer.points === opponent.points) {
        nextT1.points = 3;
        nextT2.points = 3;
      }

      if (gameWon) {
        scorer.games += 1;
        nextT1.points = 0;
        nextT2.points = 0;
        nextServer = getNextServer(currentServer);

        const maxGames = matchFormat === 'short' ? 4 : matchFormat === 'pro' ? 8 : 6;
        const tiebreakThreshold = matchFormat === 'short' ? 3 : maxGames;
        if (nextT1.games === tiebreakThreshold && nextT2.games === tiebreakThreshold) {
          nextIsTiebreak = true;
        } else if (scorer.games >= maxGames && scorer.games - opponent.games >= 2) {
          scorer.sets += 1;
          nextT1.games = 0;
          nextT2.games = 0;
        }
      }
    }

    const setEnded = nextT1.sets !== prevSetsT1 || nextT2.sets !== prevSetsT2;
    const gameEnded = nextT1.games !== prevGamesT1 || nextT2.games !== prevGamesT2 || setEnded;
    let milestone: 'Set' | 'Break' | null = null;
    if (setEnded) {
      milestone = 'Set';
    } else if (gameEnded && !isTiebreak) {
      const t1WonGame = nextT1.games > prevGamesT1 || nextT1.sets > prevSetsT1;
      const t2WonGame = nextT2.games > prevGamesT2 || nextT2.sets > prevSetsT2;
      if (t1WonGame && (currentServer === 3 || currentServer === 4)) milestone = 'Break';
      if (t2WonGame && (currentServer === 1 || currentServer === 2)) milestone = 'Break';
    }

    const prevNet = momentumTimeline.length > 0 ? momentumTimeline[momentumTimeline.length - 1].netMomentum : 0;
    const currentNet = prevNet + (winningTeam === 1 ? 1 : -1);
    const formattedAfter = formatScoreDisplay(nextT1, nextT2, nextIsTiebreak);

    setMomentumTimeline((prev) => [
      ...prev,
      {
        pointIndex: prev.length + 1,
        player: getPlayerName(metrics.actor),
        actionType: metrics.outcome,
        scoreSnapshot: `S:${nextT1.sets}-${nextT2.sets} G:${nextT1.games}-${nextT2.games} (${formattedAfter.p1}-${formattedAfter.p2})`,
        netMomentum: currentNet,
        milestone,
        winnerTeam: winningTeam
      }
    ]);

    setT1(nextT1);
    setT2(nextT2);
    setCurrentServer(nextServer);
    setIsTiebreak(nextIsTiebreak);
    setActiveServeType('First');
    setLiveRallyCount(0);
  };

  const handleFastServe = (action: 'fault' | 'ace') => {
    const serverSide: 1 | 2 = currentServer === 1 || currentServer === 2 ? 1 : 2;
    if (action === 'ace') {
      processPointOutcome(
        serverSide,
        `${isEs ? 'Ace de saque por' : 'Serve Ace by'} ${getPlayerName(currentServer)}`,
        {
          outcome: 'Winner',
          actor: currentServer,
          rally: 1,
          isAce: true
        }
      );
    } else {
      if (activeServeType === 'First') {
        setActiveServeType('Second');
      } else {
        const receiverSide: 1 | 2 = serverSide === 1 ? 2 : 1;
        processPointOutcome(
          receiverSide,
          `${isEs ? 'Doble falta por' : 'Double Fault by'} ${getPlayerName(currentServer)}`,
          {
            outcome: 'Unforced Error',
            actor: currentServer,
            rally: 0,
            isDoubleFault: true
          }
        );
      }
    }
  };

  const handleScoreClick = (side: 1 | 2) => {
    if (!isComplex) {
      // Simple MVP: Direct Game-State Logging
      const actor = side === 1 ? 1 : 3;
      const logLabel = isEs
        ? `Punto ganado por ${getTeamLabel(side)} (Peloteo: ${liveRallyCount})`
        : `Point won by ${getTeamLabel(side)} (Rally: ${liveRallyCount})`;
      processPointOutcome(side, logLabel, {
        outcome: 'Winner',
        actor,
        rally: liveRallyCount
      });
      return;
    }

    // Complex Mode: Open Detailed Stroke Classification Popup
    setPointModalSide(side);
    setSelectedOutcome('');
    setSelectedActor(side === 1 ? 1 : 3);
    setSelectedSide('');
    setSelectedStroke('');
    setSelectedLocation('');
    setSelectedErrorDir('');
  };

  const handleCommitModalPoint = () => {
    if (!pointModalSide || !selectedOutcome) return;

    let actor: 1 | 2 | 3 | 4 = selectedActor;
    if (matchMode === 'singles') {
      if (selectedOutcome === 'Winner') {
        actor = pointModalSide === 1 ? 1 : 3;
      } else {
        actor = pointModalSide === 1 ? 3 : 1;
      }
    }

    const details = [
      selectedSide,
      selectedStroke,
      selectedLocation,
      selectedErrorDir ? `${isEs ? 'Fallo' : 'Missed'} ${selectedErrorDir}` : ''
    ]
      .filter(Boolean)
      .join(' · ');

    const logText = `${getPlayerName(actor)} -> ${selectedOutcome}${details ? ` [${details}]` : ''}`;

    processPointOutcome(pointModalSide, logText, {
      outcome: selectedOutcome === 'Double Fault' ? 'Unforced Error' : selectedOutcome,
      actor,
      side: selectedSide,
      rally: liveRallyCount,
      isDoubleFault: selectedOutcome === 'Double Fault'
    });

    setPointModalSide(null);
  };

  const handleUndo = () => {
    if (pointHistory.length === 0) return;
    const last = pointHistory[pointHistory.length - 1];
    setT1(last.t1);
    setT2(last.t2);
    setCurrentServer(last.currentServer);
    setActiveServeType(last.activeServeType);
    setIsTiebreak(last.isTiebreak);
    setPointHistory((prev) => prev.slice(0, -1));
    setMomentumTimeline((prev) => prev.slice(0, -1));
  };

  const handleResetConfirmed = () => {
    setT1({ ...INITIAL_TEAM_STATS });
    setT2({ ...INITIAL_TEAM_STATS });
    setPointHistory([]);
    setMomentumTimeline([]);
    setCurrentServer(1);
    setActiveServeType('First');
    setIsTiebreak(matchFormat === 'tiebreak7' || matchFormat === 'tiebreak10');
    setLiveRallyCount(0);
    setShowResetConfirm(false);
  };

  const drawMomentumOnCanvas = (canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const centerY = h / 2;
    const axisX = 110;

    ctx.clearRect(0, 0, w, h);

    ctx.fillStyle = '#e8e8ed';
    for (let x = axisX; x < w; x += 25) {
      for (let y = 0; y < h; y += 22) {
        ctx.fillRect(x, y, 1.5, 1.5);
      }
    }

    ctx.beginPath();
    ctx.strokeStyle = '#1d1d1f';
    ctx.lineWidth = 2;
    ctx.moveTo(axisX, centerY);
    ctx.lineTo(w, centerY);
    ctx.stroke();

    ctx.beginPath();
    ctx.strokeStyle = '#111315';
    ctx.lineWidth = 2;
    ctx.moveTo(axisX, 0);
    ctx.lineTo(axisX, h);
    ctx.stroke();

    ctx.fillStyle = '#0051FF';
    ctx.font = 'bold 11px "IBM Plex Mono", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(getTeamLabel(1).slice(0, 14), 10, centerY - 40);

    ctx.fillStyle = '#DC2626';
    ctx.fillText(getTeamLabel(2).slice(0, 14), 10, centerY + 45);

    if (momentumTimeline.length === 0) {
      ctx.fillStyle = '#5A6065';
      ctx.font = 'italic 12px "IBM Plex Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(
        isEs ? 'Aún no hay puntos registrados.' : 'No match points recorded yet.',
        (w + axisX) / 2,
        centerY - 8
      );
      return;
    }

    let maxSwing = 5;
    momentumTimeline.forEach((pt) => {
      if (Math.abs(pt.netMomentum) > maxSwing) maxSwing = Math.abs(pt.netMomentum);
    });

    const horizontalSpan = w - axisX - 30;
    const stepX = horizontalSpan / momentumTimeline.length;
    const scaleY = (centerY - 35) / maxSwing;

    ctx.beginPath();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#111315';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.moveTo(axisX, centerY);

    momentumTimeline.forEach((pt, idx) => {
      const cx = axisX + (idx + 1) * stepX;
      const cy = centerY - pt.netMomentum * scaleY;
      ctx.lineTo(cx, cy);
    });
    ctx.stroke();

    momentumTimeline.forEach((pt, idx) => {
      const cx = axisX + (idx + 1) * stepX;
      const cy = centerY - pt.netMomentum * scaleY;

      if (pt.milestone === 'Set') {
        ctx.beginPath();
        ctx.strokeStyle = '#111315';
        ctx.lineWidth = 2;
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, h);
        ctx.stroke();

        ctx.fillStyle = '#111315';
        ctx.font = 'bold 10px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('SET', cx, h - 8);
      } else if (pt.milestone === 'Break') {
        ctx.beginPath();
        ctx.strokeStyle = '#DC2626';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 4]);
        ctx.moveTo(cx, 0);
        ctx.lineTo(cx, h);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.fillStyle = '#111315';
        ctx.font = 'bold 9px "IBM Plex Mono", monospace';
        ctx.textAlign = 'center';
        ctx.fillText('BREAK', cx, cy - 11);
      }

      ctx.beginPath();
      ctx.arc(cx, cy, 4, 0, 2 * Math.PI);
      ctx.fillStyle = pt.winnerTeam === 1 ? '#0051FF' : '#DC2626';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  };

  useEffect(() => {
    drawMomentumOnCanvas(canvasRef.current);
    if (showReportModal) {
      drawMomentumOnCanvas(modalCanvasRef.current);
    }
  }, [momentumTimeline, showReportModal, p1aName, p2aName, matchMode, lang]);

  const downloadHTMLReport = () => {
    const canvas = modalCanvasRef.current || canvasRef.current;
    const imgData = canvas ? canvas.toDataURL('image/png') : '';
    const totalPts = t1.totalWon + t2.totalWon;
    const t1Pct = totalPts > 0 ? ((t1.totalWon / totalPts) * 100).toFixed(1) : '0.0';
    const t2Pct = totalPts > 0 ? ((t2.totalWon / totalPts) * 100).toFixed(1) : '0.0';

    const htmlContent = `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<title>Match Performance Report — ${getTeamLabel(1)} vs ${getTeamLabel(2)}</title>
<style>
  body { font-family: -apple-system, BlinkMacSystemFont, sans-serif; background: #f5f5f7; color: #1d1d1f; padding: 40px 20px; }
  .card { max-width: 650px; margin: 0 auto; background: #fff; border-radius: 24px; padding: 30px; border: 1px solid #e8e8ed; }
  h1 { margin: 0 0 8px 0; font-size: 22px; border-bottom: 2px solid #0071e3; padding-bottom: 12px; }
  .meta { color: #86868b; font-size: 13px; margin-bottom: 20px; }
  .row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #f0f0f2; font-size: 14px; }
  img { width: 100%; height: auto; margin-top: 16px; border: 1px solid #e8e8ed; border-radius: 12px; }
</style>
</head>
<body>
  <div class="card">
    <h1>${isEs ? 'Reporte de Rendimiento del Partido' : 'Comprehensive Performance Match Report'}</h1>
    <div class="meta">${getTeamLabel(1)} (${t1.sets} Sets / ${t1.games} Games) vs ${getTeamLabel(2)} (${t2.sets} Sets / ${t2.games} Games)</div>
    <div class="row"><strong>${t1.totalWon} (${t1Pct}%)</strong><span>${isEs ? 'Total de Puntos Ganados' : 'Total Points Won'}</span><strong>${t2.totalWon} (${t2Pct}%)</strong></div>
    <div class="row"><strong>${t1.winners}</strong><span>Winners</span><strong>${t2.winners}</strong></div>
    <div class="row"><strong>${t1.unforced}</strong><span>${isEs ? 'Errores No Forzados' : 'Unforced Errors'}</span><strong>${t2.unforced}</strong></div>
    ${imgData ? `<img src="${imgData}" alt="Momentum Graph" />` : ''}
  </div>
</body>
</html>`;

    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Match_Report_${new Date().toISOString().slice(0, 10)}.html`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const formattedScores = formatScoreDisplay(t1, t2, isTiebreak);
  const totalPoints = t1.totalWon + t2.totalWon;
  const t1WinPct = totalPoints > 0 ? ((t1.totalWon / totalPoints) * 100).toFixed(1) + '%' : '0.0%';
  const t2WinPct = totalPoints > 0 ? ((t2.totalWon / totalPoints) * 100).toFixed(1) + '%' : '0.0%';
  const t1ServePct = t1.totalServes > 0 ? Math.round((t1.serveIn / t1.totalServes) * 100) + '%' : '0%';
  const t2ServePct = t2.totalServes > 0 ? Math.round((t2.serveIn / t2.totalServes) * 100) + '%' : '0%';

  return (
    <div className="max-w-4xl mx-auto">
      {/* Top Bar (Matches Simple MVP) */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 bg-white hover:bg-[#111315] text-[#111315] hover:text-white border border-[#111315] text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isEs ? 'Volver a Herramientas' : 'Back to Tools'}</span>
        </button>

        <span className="font-mono text-xs uppercase tracking-widest px-3 py-1.5 bg-[#0051FF]/10 text-[#0051FF] border border-[#0051FF]/30 font-semibold">
          {isComplex
            ? isEs
              ? '🎾 Scorekeeper Pro · Estadísticas Avanzadas'
              : '🎾 Scorekeeper Pro · Advanced Stats'
            : isEs
            ? '🎾 Scorekeeper Pro · MVP Simple'
            : '🎾 Scorekeeper Pro · Simple MVP'}
        </span>
      </div>

      {/* Main App Card (Matches Simple MVP) */}
      <div className="bg-white border-2 border-[#111315] shadow-md overflow-hidden relative flex flex-col">
        {/* Match Type & Format Bar */}
        <div className="p-3 sm:p-4 bg-[#F4F4F0] border-b border-[#E2E2DC] flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 flex-1 min-w-[200px]">
            <button
              onClick={() => {
                setMatchMode('singles');
                if (currentServer === 2 || currentServer === 4) setCurrentServer(1);
              }}
              className={`flex-1 py-2 px-3 text-xs font-mono uppercase tracking-wider font-semibold border transition-colors cursor-pointer ${
                matchMode === 'singles'
                  ? 'bg-[#0051FF] text-white border-[#0051FF]'
                  : 'bg-white text-[#5A6065] border-[#E2E2DC] hover:text-[#111315]'
              }`}
            >
              {isEs ? 'Individuales' : 'Singles'}
            </button>
            <button
              onClick={() => setMatchMode('doubles')}
              className={`flex-1 py-2 px-3 text-xs font-mono uppercase tracking-wider font-semibold border transition-colors cursor-pointer ${
                matchMode === 'doubles'
                  ? 'bg-[#0051FF] text-white border-[#0051FF]'
                  : 'bg-white text-[#5A6065] border-[#E2E2DC] hover:text-[#111315]'
              }`}
            >
              {isEs ? 'Dobles' : 'Doubles'}
            </button>
            {!isTiebreak && (
              <button
                onClick={() => setRuleNoAd((prev) => !prev)}
                className={`flex-1 py-2 px-3 text-xs font-mono uppercase tracking-wider font-semibold border transition-colors cursor-pointer ${
                  ruleNoAd
                    ? 'bg-[#111315] text-[#D2F800] border-[#111315]'
                    : 'bg-white text-[#111315] border-[#E2E2DC]'
                }`}
              >
                {ruleNoAd ? (isEs ? 'Sin Ventaja' : 'No-Ad') : isEs ? 'Ventaja' : 'Advantage'}
              </button>
            )}
          </div>

          <select
            value={matchFormat}
            onChange={(e) => {
              const fmt = e.target.value as typeof matchFormat;
              setMatchFormat(fmt);
              setIsTiebreak(fmt === 'tiebreak7' || fmt === 'tiebreak10');
              setT1({ ...INITIAL_TEAM_STATS });
              setT2({ ...INITIAL_TEAM_STATS });
              setPointHistory([]);
              setMomentumTimeline([]);
              setCurrentServer(1);
              setActiveServeType('First');
              setLiveRallyCount(0);
            }}
            className="w-full sm:w-auto sm:flex-1 min-w-[200px] bg-white border border-[#E2E2DC] px-3 py-2 text-xs font-mono text-[#111315] font-semibold focus:outline-none focus:border-[#0051FF]"
          >
            <option value="standard">{isEs ? 'Set Estándar (6 Juegos)' : 'Standard Set (6 Games)'}</option>
            <option value="short">{isEs ? 'Set Corto (4 Juegos / Fast4)' : 'Short Set (4 Games / Fast4)'}</option>
            <option value="pro">{isEs ? 'Pro Set (8 Juegos)' : 'Pro Set (8 Games)'}</option>
            <option value="tiebreak7">{isEs ? 'Tiebreak a 7 Puntos' : '7-Point Tiebreak Match'}</option>
            <option value="tiebreak10">{isEs ? 'Super Tiebreak a 10 Puntos' : '10-Point Tiebreak Match'}</option>
          </select>
        </div>

        {/* Editable Players & Sets/Games Badges (Tap dot to change server — Matches Simple MVP) */}
        <div className="p-4 sm:p-5 border-b border-[#E2E2DC] grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Team 1 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#0051FF] font-bold">
                {matchMode === 'singles' ? getPlayerName(1) : isEs ? 'Equipo 1' : 'Team 1'}
              </span>
              <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#F4F4F0] border border-[#E2E2DC]">
                {t1.sets} Sets ({t1.games} {isEs ? 'Juegos' : 'Games'})
              </span>
            </div>

            <div className="flex items-center gap-2.5 bg-[#F4F4F0]/60 p-2 border border-[#E2E2DC]">
              <button
                type="button"
                onClick={() => setCurrentServer(1)}
                title={isEs ? 'Asignar saque' : 'Set as server'}
                className={`w-4 h-4 rounded-full border transition-all cursor-pointer shrink-0 ${
                  currentServer === 1
                    ? 'bg-[#D2F800] border-[#111315] ring-2 ring-[#D2F800]/60'
                    : 'bg-[#E2E2DC] border-[#5A6065]/40'
                }`}
              />
              <input
                type="text"
                value={p1aName}
                onChange={(e) => setP1aName(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#111315] focus:outline-none border-b border-transparent focus:border-[#0051FF]"
              />
            </div>

            {matchMode === 'doubles' && (
              <div className="flex items-center gap-2.5 bg-[#F4F4F0]/60 p-2 border border-[#E2E2DC]">
                <button
                  type="button"
                  onClick={() => setCurrentServer(2)}
                  title={isEs ? 'Asignar saque' : 'Set as server'}
                  className={`w-4 h-4 rounded-full border transition-all cursor-pointer shrink-0 ${
                    currentServer === 2
                      ? 'bg-[#D2F800] border-[#111315] ring-2 ring-[#D2F800]/60'
                      : 'bg-[#E2E2DC] border-[#5A6065]/40'
                  }`}
                />
                <input
                  type="text"
                  value={p1bName}
                  onChange={(e) => setP1bName(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-[#111315] focus:outline-none border-b border-transparent focus:border-[#0051FF]"
                />
              </div>
            )}
          </div>

          {/* Team 2 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-[#5A6065] font-bold">
                {matchMode === 'singles' ? getPlayerName(3) : isEs ? 'Equipo 2' : 'Team 2'}
              </span>
              <span className="font-mono text-xs font-bold px-2.5 py-1 bg-[#F4F4F0] border border-[#E2E2DC]">
                {t2.sets} Sets ({t2.games} {isEs ? 'Juegos' : 'Games'})
              </span>
            </div>

            <div className="flex items-center gap-2.5 bg-[#F4F4F0]/60 p-2 border border-[#E2E2DC]">
              <button
                type="button"
                onClick={() => setCurrentServer(3)}
                title={isEs ? 'Asignar saque' : 'Set as server'}
                className={`w-4 h-4 rounded-full border transition-all cursor-pointer shrink-0 ${
                  currentServer === 3
                    ? 'bg-[#D2F800] border-[#111315] ring-2 ring-[#D2F800]/60'
                    : 'bg-[#E2E2DC] border-[#5A6065]/40'
                }`}
              />
              <input
                type="text"
                value={p2aName}
                onChange={(e) => setP2aName(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-[#111315] focus:outline-none border-b border-transparent focus:border-[#0051FF]"
              />
            </div>

            {matchMode === 'doubles' && (
              <div className="flex items-center gap-2.5 bg-[#F4F4F0]/60 p-2 border border-[#E2E2DC]">
                <button
                  type="button"
                  onClick={() => setCurrentServer(4)}
                  title={isEs ? 'Asignar saque' : 'Set as server'}
                  className={`w-4 h-4 rounded-full border transition-all cursor-pointer shrink-0 ${
                    currentServer === 4
                      ? 'bg-[#D2F800] border-[#111315] ring-2 ring-[#D2F800]/60'
                      : 'bg-[#E2E2DC] border-[#5A6065]/40'
                  }`}
                />
                <input
                  type="text"
                  value={p2bName}
                  onChange={(e) => setP2bName(e.target.value)}
                  className="w-full bg-transparent text-sm font-semibold text-[#111315] focus:outline-none border-b border-transparent focus:border-[#0051FF]"
                />
              </div>
            )}
          </div>
        </div>

        {/* Main 3-Column Scoreboard Body (Mobile-first: Dark Scoreboard on top on mobile, center on desktop) */}
        <div className="flex flex-col md:flex-row border-b border-[#E2E2DC]">
          {/* Center Main Score Display (Dark Ink Panel — Matches Simple MVP) */}
          <div className="order-1 md:order-2 flex-[1.2] bg-[#111315] text-white py-7 px-4 flex flex-col items-center justify-center">
            <div className="font-mono text-[10px] uppercase tracking-widest text-[#D2F800] mb-3 text-center">
              {isComplex
                ? isEs
                  ? 'Toca el marcador para clasificar el punto'
                  : 'Tap score to log point & stroke metrics'
                : isEs
                ? 'Toca el marcador para sumar punto directo'
                : 'Tap score to award point directly'}
            </div>
            <div className="flex items-center justify-around w-full">
              <button
                onClick={() => handleScoreClick(1)}
                className="text-center flex-1 min-w-0 py-3 px-2 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-white/70 truncate mb-2">
                  {getTeamLabel(1)}
                </div>
                <div className="font-mono text-6xl sm:text-7xl font-extrabold tabular-nums text-white leading-none">
                  {formattedScores.p1}
                </div>
              </button>

              <div className="font-mono text-3xl text-white/30 px-2">:</div>

              <button
                onClick={() => handleScoreClick(2)}
                className="text-center flex-1 min-w-0 py-3 px-2 hover:bg-white/10 transition-colors cursor-pointer"
              >
                <div className="font-mono text-xs uppercase tracking-wider text-white/70 truncate mb-2">
                  {getTeamLabel(2)}
                </div>
                <div className="font-mono text-6xl sm:text-7xl font-extrabold tabular-nums text-white leading-none">
                  {formattedScores.p2}
                </div>
              </button>
            </div>
          </div>

          {/* Left Side Panel: Serve Controls */}
          <div className="order-2 md:order-1 flex-1 p-4 sm:p-5 border-b md:border-b-0 md:border-r border-[#E2E2DC] flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[#5A6065] font-bold">
                {isEs ? 'Control de Saque' : 'Serve Controls'}
              </span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 bg-[#D2F800] text-[#111315] font-bold truncate max-w-[130px]">
                {getPlayerName(currentServer)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <button
                onClick={() => setActiveServeType('First')}
                className={`py-2 px-2 text-xs font-mono uppercase tracking-wider font-semibold border transition-colors cursor-pointer ${
                  activeServeType === 'First'
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-[#F4F4F0] text-[#5A6065] border-[#E2E2DC] hover:text-[#111315]'
                }`}
              >
                {isEs ? '1er Saque' : '1st Serve'}
              </button>
              <button
                onClick={() => setActiveServeType('Second')}
                className={`py-2 px-2 text-xs font-mono uppercase tracking-wider font-semibold border transition-colors cursor-pointer ${
                  activeServeType === 'Second'
                    ? 'bg-[#111315] text-white border-[#111315]'
                    : 'bg-[#F4F4F0] text-[#5A6065] border-[#E2E2DC] hover:text-[#111315]'
                }`}
              >
                {isEs ? '2do Saque' : '2nd Serve'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleFastServe('ace')}
                className="py-2.5 px-2 bg-[#0051FF] hover:bg-[#0040CC] text-white font-mono text-xs uppercase font-bold transition-colors cursor-pointer"
              >
                {isEs ? 'Ace' : 'Serve Ace'}
              </button>
              <button
                onClick={() => handleFastServe('fault')}
                className="py-2.5 px-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-mono text-xs uppercase font-bold transition-colors cursor-pointer"
              >
                {isEs ? 'Falta' : 'Fault'}
              </button>
            </div>
          </div>

          {/* Right Side Panel: Rally Parameters */}
          <div className="order-3 flex-1 p-4 sm:p-5 md:border-l border-[#E2E2DC] flex flex-col justify-between gap-3">
            <div className="font-mono text-xs uppercase tracking-wider text-[#5A6065] font-bold">
              {isEs ? 'Parámetros de Peloteo' : 'Rally Counter'}
            </div>
            <div
              onClick={() => setLiveRallyCount((c) => c + 1)}
              className="w-full bg-[#F4F4F0]/60 border-2 border-[#0051FF] p-3 text-center cursor-pointer select-none hover:bg-[#0051FF]/5 transition-colors"
            >
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#5A6065] font-bold">
                {isEs ? 'Toques (Toca para sumar)' : 'Touches (Tap to Add)'}
              </div>
              <div className="text-4xl font-extrabold text-[#111315] mt-1 font-mono-tabular">
                {liveRallyCount}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <button
                onClick={() => setLiveRallyCount((c) => Math.max(0, c - 1))}
                className="py-1.5 border border-[#E2E2DC] bg-[#F4F4F0] hover:bg-[#E2E2DC] text-xs font-mono font-bold text-[#111315] flex items-center justify-center cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setLiveRallyCount(0)}
                className="py-1.5 border border-[#E2E2DC] bg-[#F4F4F0] hover:bg-[#E2E2DC] text-xs font-mono font-bold text-[#5A6065] cursor-pointer"
              >
                0
              </button>
              <button
                onClick={() => setLiveRallyCount((c) => c + 1)}
                className="py-1.5 border border-[#E2E2DC] bg-[#F4F4F0] hover:bg-[#E2E2DC] text-xs font-mono font-bold text-[#111315] flex items-center justify-center cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Section Tabs Bar (Sharp Swiss Editorial Style) */}
        <div className="bg-[#F4F4F0] border-b border-[#E2E2DC] grid grid-cols-3">
          <button
            onClick={() => setActiveBottomTab('match-stats')}
            className={`py-3 text-center text-xs font-mono uppercase tracking-wider font-bold border-b-2 transition-colors cursor-pointer ${
              activeBottomTab === 'match-stats'
                ? 'border-[#0051FF] bg-white text-[#0051FF]'
                : 'border-transparent text-[#5A6065] hover:text-[#111315]'
            }`}
          >
            {isEs ? 'Estadísticas' : 'Match Stats'}
          </button>
          <button
            onClick={() => setActiveBottomTab('shot-stats')}
            className={`py-3 text-center text-xs font-mono uppercase tracking-wider font-bold border-b-2 transition-colors cursor-pointer ${
              activeBottomTab === 'shot-stats'
                ? 'border-[#0051FF] bg-white text-[#0051FF]'
                : 'border-transparent text-[#5A6065] hover:text-[#111315]'
            }`}
          >
            {isEs ? 'Golpes' : 'Shot Stats'}
          </button>
          <button
            onClick={() => setActiveBottomTab('match-log')}
            className={`py-3 text-center text-xs font-mono uppercase tracking-wider font-bold border-b-2 transition-colors cursor-pointer ${
              activeBottomTab === 'match-log'
                ? 'border-[#0051FF] bg-white text-[#0051FF]'
                : 'border-transparent text-[#5A6065] hover:text-[#111315]'
            }`}
          >
            {isEs ? 'Registro' : 'Match Log'}
          </button>
        </div>

        {/* Statistics & Log Panel */}
        <div className="p-4 sm:p-6 min-h-[210px] max-h-[340px] overflow-y-auto bg-[#F4F4F0]/40 border-b border-[#E2E2DC]">
          {activeBottomTab === 'match-stats' && (
            <div className="bg-white border border-[#E2E2DC] p-4">
              <div className="font-mono text-xs uppercase tracking-widest text-[#0051FF] font-bold mb-3">
                {isEs ? 'Estadísticas Generales' : 'General Statistics'}
              </div>
              <div className="divide-y divide-[#E2E2DC] text-sm font-mono-tabular">
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#0051FF]">{t1.totalWon}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">
                    {isEs ? 'Total de Puntos Ganados' : 'Total Points Won'}
                  </span>
                  <span className="w-16 font-bold text-right text-[#111315]">{t2.totalWon}</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#0051FF]">{t1WinPct}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">
                    {isEs ? '% de Puntos Ganados' : '% of Points Won'}
                  </span>
                  <span className="w-16 font-bold text-right text-[#111315]">{t2WinPct}</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#0051FF]">{t1ServePct}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">
                    {isEs ? '% 1er Saque Adentro' : '1st Serve In %'}
                  </span>
                  <span className="w-16 font-bold text-right text-[#111315]">{t2ServePct}</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#0051FF]">{t1.r1}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">
                    {isEs ? '0-4 Toques' : '0-4 Touches'}
                  </span>
                  <span className="w-16 font-bold text-right text-[#111315]">{t2.r1}</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#0051FF]">{t1.r2}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">
                    {isEs ? '5-8 Toques' : '5-8 Touches'}
                  </span>
                  <span className="w-16 font-bold text-right text-[#111315]">{t2.r2}</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#0051FF]">{t1.r3}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">
                    {isEs ? '9+ Toques' : '9+ Touches'}
                  </span>
                  <span className="w-16 font-bold text-right text-[#111315]">{t2.r3}</span>
                </div>
              </div>
            </div>
          )}

          {activeBottomTab === 'shot-stats' && (
            <div className="bg-white border border-[#E2E2DC] p-4">
              <div className="font-mono text-xs uppercase tracking-widest text-[#0051FF] font-bold mb-3">
                {isEs ? 'Rendimiento de Métricas de Golpeo' : 'Shot Metric Performance'}
              </div>
              <div className="divide-y divide-[#E2E2DC] text-sm font-mono-tabular">
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#0051FF]">{t1.winners}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">Winners</span>
                  <span className="w-16 font-bold text-right text-[#111315]">{t2.winners}</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#DC2626]">{t1.unforced}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">
                    {isEs ? 'Errores No Forzados' : 'Unforced Errors'}
                  </span>
                  <span className="w-16 font-bold text-right text-[#DC2626]">{t2.unforced}</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#0051FF]">{t1.aces}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">Aces</span>
                  <span className="w-16 font-bold text-right text-[#111315]">{t2.aces}</span>
                </div>
                <div className="flex justify-between items-center py-2.5">
                  <span className="w-16 font-bold text-left text-[#DC2626]">{t1.doubleFaults}</span>
                  <span className="text-[#5A6065] text-center flex-1 font-sans-ui font-medium text-xs sm:text-sm">
                    {isEs ? 'Dobles Faltas' : 'Double Faults'}
                  </span>
                  <span className="w-16 font-bold text-right text-[#DC2626]">{t2.doubleFaults}</span>
                </div>
              </div>
            </div>
          )}

          {activeBottomTab === 'match-log' && (
            <div className="bg-white border border-[#E2E2DC] p-4">
              <div className="font-mono text-xs uppercase tracking-widest text-[#0051FF] font-bold mb-3">
                {isEs ? 'Historial de Puntos' : 'Point Ledger Chronicle'}
              </div>
              <div className="divide-y divide-[#E2E2DC]">
                {pointHistory.length === 0 ? (
                  <p className="text-xs font-mono text-[#5A6065] py-6 text-center">
                    {isEs ? 'Aún no hay puntos registrados.' : 'No points logged yet.'}
                  </p>
                ) : (
                  [...pointHistory].reverse().map((node, idx) => (
                    <div key={idx} className="py-2.5 flex justify-between items-center gap-3 text-xs sm:text-sm text-[#111315]">
                      <span className="font-mono">{node.logText}</span>
                      {idx === 0 && (
                        <button
                          onClick={handleUndo}
                          className="bg-[#DC2626] hover:bg-[#B91C1C] text-white font-mono text-[11px] uppercase px-2.5 py-1 font-bold cursor-pointer shrink-0"
                        >
                          {isEs ? 'Deshacer' : 'Undo'}
                        </button>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Bottom Utility Buttons (Matches Simple MVP) */}
        <div className="p-4 sm:p-5 bg-white flex flex-wrap items-center gap-3">
          <button
            onClick={handleUndo}
            disabled={pointHistory.length === 0}
            className="flex-1 min-w-[130px] py-3 px-4 border border-[#111315] bg-white hover:bg-[#F4F4F0] disabled:opacity-40 text-[#111315] font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{isEs ? 'Deshacer Punto' : 'Undo Point'}</span>
          </button>

          <button
            onClick={() => setShowReportModal(true)}
            className="flex-1 min-w-[160px] py-3 px-4 bg-[#0051FF] hover:bg-[#0040CC] text-white font-mono text-xs uppercase tracking-wider font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <BarChart2 className="w-4 h-4" />
            <span>{isEs ? 'Ver Reporte Resumen' : 'View Summary Report'}</span>
          </button>

          {!showResetConfirm ? (
            <button
              onClick={() => setShowResetConfirm(true)}
              className="flex-1 min-w-[130px] py-3 px-4 border border-[#DC2626] text-[#DC2626] hover:bg-[#DC2626] hover:text-white font-mono text-xs uppercase tracking-wider font-bold transition-colors cursor-pointer"
            >
              {isEs ? 'Reiniciar Partido' : 'Reset Match'}
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleResetConfirmed}
                className="py-3 px-3 bg-[#DC2626] text-white font-mono text-xs uppercase font-bold flex items-center gap-1 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>{isEs ? 'Confirmar' : 'Confirm'}</span>
              </button>
              <button
                onClick={() => setShowResetConfirm(false)}
                className="py-3 px-3 bg-[#E2E2DC] text-[#111315] font-mono text-xs uppercase font-bold cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Complex Point Classification Overlay (Sharp Swiss Editorial Style) */}
        {isComplex && pointModalSide !== null && (
          <div className="absolute inset-0 bg-white z-50 p-5 sm:p-6 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between border-b border-[#E2E2DC] pb-3 mb-5">
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-[#0051FF] font-bold">
                  {isEs ? 'REGISTRO DE PUNTO' : 'POINT CLASSIFICATION'}
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-[#111315]">
                  {isEs ? `Punto ganado por: ${getTeamLabel(pointModalSide)}` : `Point won by: ${getTeamLabel(pointModalSide)}`}
                </h3>
              </div>
              <button
                onClick={() => setPointModalSide(null)}
                className="p-1.5 text-[#5A6065] hover:text-[#111315] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A6065] mb-2">
                  {isEs ? '¿Cómo ganaron este punto?' : 'How did they win this point?'}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { val: 'Winner' as const, label: isEs ? 'Conectó un Winner' : 'Hit a Winner' },
                    { val: 'Unforced Error' as const, label: isEs ? 'Error No Forzado Rival' : 'Opponent Unforced Error' },
                    { val: 'Forced Error' as const, label: isEs ? 'Error Forzado Rival' : 'Forced Opponent Error' },
                    { val: 'Double Fault' as const, label: isEs ? 'Doble Falta Rival' : 'Opponent Double Fault' }
                  ].map((item) => (
                    <button
                      key={item.val}
                      onClick={() => {
                        setSelectedOutcome(item.val);
                        const defaultActorSide =
                          item.val === 'Winner'
                            ? pointModalSide
                            : pointModalSide === 1
                            ? 2
                            : 1;
                        setSelectedActor(defaultActorSide === 1 ? 1 : 3);
                      }}
                      className={`py-2.5 px-3 text-xs font-mono uppercase tracking-wider font-bold border transition-colors cursor-pointer ${
                        selectedOutcome === item.val
                          ? 'bg-[#0051FF] border-[#0051FF] text-white'
                          : 'bg-[#F4F4F0] border-[#E2E2DC] text-[#111315] hover:border-[#0051FF]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {selectedOutcome && selectedOutcome !== 'Double Fault' && (
                <>
                  {matchMode === 'doubles' && (
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A6065] mb-2">
                        {selectedOutcome === 'Winner'
                          ? isEs ? '¿Qué jugador conectó el winner?' : 'Which player hit the winner?'
                          : isEs ? '¿Qué rival cometió el error?' : 'Which opponent made the error?'}
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {((selectedOutcome === 'Winner' ? pointModalSide : pointModalSide === 1 ? 2 : 1) === 1
                          ? ([1, 2] as const)
                          : ([3, 4] as const)
                        ).map((pNum) => (
                          <button
                            key={pNum}
                            onClick={() => setSelectedActor(pNum)}
                            className={`py-2.5 px-3 text-xs font-mono uppercase tracking-wider font-bold border transition-colors cursor-pointer ${
                              selectedActor === pNum
                                ? 'bg-[#0051FF] border-[#0051FF] text-white'
                                : 'bg-[#F4F4F0] border-[#E2E2DC] text-[#111315] hover:border-[#0051FF]'
                            }`}
                          >
                            {getPlayerName(pNum)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A6065] mb-2">
                      {isEs ? '¿De qué lado fue el golpe?' : 'On what side was the shot?'}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { val: 'Forehand' as const, label: isEs ? 'Derecha (Forehand)' : 'Forehand' },
                        { val: 'Backhand' as const, label: isEs ? 'Revés (Backhand)' : 'Backhand' }
                      ].map((s) => (
                        <button
                          key={s.val}
                          onClick={() => setSelectedSide(s.val)}
                          className={`py-2.5 px-3 text-xs font-mono uppercase tracking-wider font-bold border transition-colors cursor-pointer ${
                            selectedSide === s.val
                              ? 'bg-[#0051FF] border-[#0051FF] text-white'
                              : 'bg-[#F4F4F0] border-[#E2E2DC] text-[#111315] hover:border-[#0051FF]'
                          }`}
                        >
                          {s.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedSide && (
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A6065] mb-2">
                        {isEs ? '¿Qué tipo de golpe?' : 'What type of stroke?'}
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { val: 'Groundstroke', label: isEs ? 'Fondo' : 'Groundstroke' },
                          { val: 'Return', label: isEs ? 'Devolución' : 'Return' },
                          { val: 'Passing', label: 'Passing' },
                          { val: 'Approach', label: 'Approach' },
                          { val: 'Slice', label: 'Slice' },
                          { val: 'Volley', label: isEs ? 'Volea' : 'Volley' },
                          { val: 'Overhead', label: isEs ? 'Remate' : 'Overhead' }
                        ].map((st) => (
                          <button
                            key={st.val}
                            onClick={() => setSelectedStroke(st.val)}
                            className={`py-2 px-2 text-xs font-mono uppercase tracking-wider font-bold border transition-colors cursor-pointer ${
                              selectedStroke === st.val
                                ? 'bg-[#0051FF] border-[#0051FF] text-white'
                                : 'bg-[#F4F4F0] border-[#E2E2DC] text-[#111315] hover:border-[#0051FF]'
                            }`}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedStroke && (
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A6065] mb-2">
                        {isEs ? '¿Dónde fue colocada la pelota?' : 'Where was the ball placed?'}
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { val: 'Cross Court', label: isEs ? 'Cruzado' : 'Cross Court' },
                          { val: 'Middle Channel', label: isEs ? 'Al Centro' : 'Middle Channel' },
                          { val: 'Down the Line', label: isEs ? 'Paralelo' : 'Down the Line' }
                        ].map((loc) => (
                          <button
                            key={loc.val}
                            onClick={() => setSelectedLocation(loc.val)}
                            className={`py-2 px-2 text-xs font-mono uppercase tracking-wider font-bold border transition-colors cursor-pointer ${
                              selectedLocation === loc.val
                                ? 'bg-[#0051FF] border-[#0051FF] text-white'
                                : 'bg-[#F4F4F0] border-[#E2E2DC] text-[#111315] hover:border-[#0051FF]'
                            }`}
                          >
                            {loc.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedStroke && selectedOutcome !== 'Winner' && (
                    <div>
                      <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#5A6065] mb-2">
                        {isEs ? '¿Cómo falló el tiro?' : 'How did the error miss the court lines?'}
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { val: 'Long / Deep', label: isEs ? 'Larga' : 'Long / Deep' },
                          { val: 'In the Net', label: isEs ? 'En la Red' : 'In the Net' },
                          { val: 'Wide / Lateral', label: isEs ? 'Ancha' : 'Wide / Lateral' }
                        ].map((err) => (
                          <button
                            key={err.val}
                            onClick={() => setSelectedErrorDir(err.val)}
                            className={`py-2 px-2 text-xs font-mono uppercase tracking-wider font-bold border transition-colors cursor-pointer ${
                              selectedErrorDir === err.val
                                ? 'bg-[#DC2626] border-[#DC2626] text-white'
                                : 'bg-[#F4F4F0] border-[#E2E2DC] text-[#111315] hover:border-[#DC2626]'
                            }`}
                          >
                            {err.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              <div className="flex items-center gap-3 pt-4 border-t border-dashed border-[#E2E2DC]">
                <span className="font-mono text-xs uppercase font-bold text-[#111315]">
                  {isEs ? 'Peloteo:' : 'Rally Length:'}
                </span>
                <input
                  type="range"
                  min={0}
                  max={30}
                  value={liveRallyCount}
                  onChange={(e) => setLiveRallyCount(Number(e.target.value))}
                  className="flex-1 accent-[#0051FF]"
                />
                <span className="font-bold text-sm text-[#0051FF] min-w-[36px] text-right font-mono-tabular">
                  {liveRallyCount}
                </span>
              </div>
            </div>

            <div className="mt-auto pt-5 flex gap-3">
              <button
                onClick={() => setPointModalSide(null)}
                className="flex-1 py-3 border border-[#111315] bg-white hover:bg-[#F4F4F0] text-[#111315] font-mono text-xs uppercase tracking-wider font-bold cursor-pointer"
              >
                {isEs ? 'Cancelar' : 'Cancel'}
              </button>
              <button
                onClick={handleCommitModalPoint}
                disabled={!selectedOutcome}
                className="flex-1 py-3 bg-[#0051FF] hover:bg-[#0040CC] text-white font-mono text-xs uppercase tracking-wider font-bold disabled:opacity-40 cursor-pointer"
              >
                {isEs ? 'Guardar Punto' : 'Save Point'}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Summary Report Modal (Matches Simple MVP) */}
      {showReportModal && (
        <div
          className="fixed inset-0 z-50 bg-[#111315]/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowReportModal(false)}
        >
          <div
            className="bg-white border-2 border-[#111315] max-w-2xl w-full p-5 sm:p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E2DC] pb-3 mb-4">
              <h3 className="font-serif text-2xl text-[#111315]">
                {isEs ? '📊 Reporte de Rendimiento y Momentum' : '📊 Performance & Momentum Report'}
              </h3>
              <button
                onClick={() => setShowReportModal(false)}
                className="p-1 text-[#5A6065] hover:text-[#111315] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-[#F4F4F0] p-3.5 border border-[#E2E2DC] text-xs font-mono mb-4">
              <div className="flex justify-between">
                <span className="text-[#5A6065]">{isEs ? 'Modalidad:' : 'Mode:'}</span>
                <strong className="uppercase">{matchMode}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A6065]">{isEs ? 'Regla:' : 'Protocol:'}</span>
                <strong>{ruleNoAd ? 'No-Ad' : 'Advantage'}</strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A6065]">{getTeamLabel(1)}:</span>
                <strong>
                  {t1.sets} Sets / {t1.games} {isEs ? 'Juegos' : 'Games'}
                </strong>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5A6065]">{getTeamLabel(2)}:</span>
                <strong>
                  {t2.sets} Sets / {t2.games} {isEs ? 'Juegos' : 'Games'}
                </strong>
              </div>
            </div>

            {/* Comparative Bars */}
            <div className="border border-[#E2E2DC] p-4 mb-4 space-y-3">
              <div className="font-mono text-xs uppercase tracking-wider text-[#0051FF] font-bold">
                {isEs ? 'Comparación de Totales Acumulados' : 'Accumulated Stat Totals Comparison'}
              </div>
              {[
                { label: isEs ? 'Total de Puntos Ganados' : 'Total Points Won', v1: t1.totalWon, v2: t2.totalWon },
                { label: 'Winners', v1: t1.winners, v2: t2.winners },
                { label: isEs ? 'Errores No Forzados' : 'Unforced Errors', v1: t1.unforced, v2: t2.unforced },
                { label: isEs ? '0-4 Toques' : '0-4 Touches', v1: t1.r1, v2: t2.r1 },
                { label: isEs ? '5-8 Toques' : '5-8 Touches', v1: t1.r2, v2: t2.r2 },
                { label: isEs ? '9+ Toques' : '9+ Touches', v1: t1.r3, v2: t2.r3 }
              ].map((row, i) => {
                const maxVal = Math.max(row.v1, row.v2, 1);
                const w1 = Math.round((row.v1 / maxVal) * 100);
                const w2 = Math.round((row.v2 / maxVal) * 100);
                return (
                  <div key={i} className="space-y-1">
                    <div className="text-[11px] font-mono text-[#5A6065] font-bold uppercase text-center">
                      {row.label}
                    </div>
                    <div className="grid grid-cols-[40px_1fr_1fr_40px] gap-2.5 items-center font-mono-tabular text-xs">
                      <span className="font-bold text-[#0051FF] text-left">{row.v1}</span>
                      <div className="bg-[#E2E2DC] h-2.5 overflow-hidden flex justify-end">
                        <div className="bg-[#0051FF] h-full transition-all" style={{ width: `${w1}%` }} />
                      </div>
                      <div className="bg-[#E2E2DC] h-2.5 overflow-hidden">
                        <div className="bg-[#DC2626] h-full transition-all" style={{ width: `${w2}%` }} />
                      </div>
                      <span className="font-bold text-[#111315] text-right">{row.v2}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Momentum Graph */}
            <div className="border border-[#E2E2DC] bg-[#F4F4F0]/50 p-4 mb-4">
              <div className="font-mono text-xs uppercase tracking-wider text-[#0051FF] font-bold mb-1">
                {isEs ? 'Gráfico de Flujo de Momentum del Partido' : 'Match Momentum Flow Chart'}
              </div>
              <div className="text-[11px] text-[#5A6065] mb-2.5">
                {isEs
                  ? 'La línea central indica empate. Hacia arriba favorece al Equipo 1 | Hacia abajo favorece al Equipo 2.'
                  : 'Baseline indicates center tie. Upward tracking favors Side 1 | Downward tracking favors Side 2.'}
              </div>
              <div className="bg-white border border-[#E2E2DC] p-2 overflow-hidden">
                <canvas
                  ref={modalCanvasRef}
                  width={600}
                  height={220}
                  className="w-full h-auto block"
                />
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-2">
              <button
                onClick={() => setShowReportModal(false)}
                className="px-4 py-2.5 border border-[#111315] text-xs font-mono uppercase font-bold cursor-pointer"
              >
                {isEs ? 'Cerrar' : 'Close Preview'}
              </button>
              <button
                onClick={downloadHTMLReport}
                className="px-4 py-2.5 bg-[#0051FF] hover:bg-[#0040CC] text-white text-xs font-mono uppercase font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{isEs ? 'Descargar Reporte (.HTML)' : 'Download Report (.HTML)'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
