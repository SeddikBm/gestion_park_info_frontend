import {AfterViewInit, Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {TicketStats} from '../../model/ticketStats';
import {Chart, ChartConfiguration, ChartOptions} from 'chart.js';
import {TicketService} from '../services/ticket.service';
import { Plugin } from 'chart.js';
import { Workbook } from 'exceljs';
import { saveAs } from 'file-saver';


@Component({
  selector: 'app-ticket-dashboard',
  standalone: false,
  templateUrl: './ticket-dashboard.component.html',
  styleUrl: './ticket-dashboard.component.css'
})
export class TicketDashboardComponent implements OnInit, AfterViewInit {

  isLoading = true;
  errorMessage = '';
  stats?: TicketStats;
  lastUpdated = new Date();
  viewMode: 'monthly' | 'daily' = 'daily';

  // === KPI values ===
  totalTickets = 0;
  totalTicketsAnimated = 0;

  openTickets = 0;
  openTicketsAnimated = 0;

  inProgressTickets = 0;
  inProgressTicketsAnimated = 0;

  resolvedTickets = 0;
  resolvedTicketsAnimated = 0;

  divisionsCount = 0;
  divisionsCountAnimated = 0;

  // === Charts ===
  ticketsByDivisionBarData: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] };
  ticketsByDivisionBarOptions: ChartOptions<'bar'> = this.baseBarOptions();

  ticketsByStatusDonutData: ChartConfiguration<'doughnut'>['data'] = { labels: [], datasets: [] };
  ticketsByStatusDonutOptions: ChartOptions<'doughnut'> = this.baseDonutOptions();

  monthlyResolutionLineData: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  monthlyResolutionLineOptions: ChartOptions<'line'> = this.baseLineOptions();

  creationClosureTimelineData: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  creationClosureTimelineOptions: ChartOptions<'line'> = this.baseLineOptions();

  // === Colors Palette ===
  private palette = ['#4c6ef5','#22b8cf','#51cf66','#fab005','#f76707','#845ef7','#ff6b6b','#82c91e'];

  // === Shadow Plugin ===
  private shadowPlugin: Plugin = {
    id: 'softShadow',
    beforeDatasetsDraw: (chart: any) => {
      const { ctx } = chart;
      ctx.save();
      ctx.shadowColor = 'rgba(13,110,253,0.15)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 4;
    },
    afterDatasetsDraw: (chart: any) => {
      chart.ctx.restore();
    }
  };

  constructor(private ticketService: TicketService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  ngAfterViewInit(): void {
    Chart.register(this.shadowPlugin);
  }

  // ======= Load Data =======
  private loadStats(): void {
    this.isLoading = true;
    this.ticketService.ticketStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.lastUpdated = new Date();

        // === KPIs ===
        this.totalTickets = Object.values(data.ticketsByStatus || {}).reduce((a, b) => a + b, 0);
        this.openTickets = data.countOpenTickets || 0;
        this.inProgressTickets = data.countInProgressTickets || 0;
        this.resolvedTickets = data.countResolvedTickets || 0;
        this.divisionsCount = Object.keys(data.ticketsByDivision || {}).length;

        // Animate counters
        this.animateCounter('totalTicketsAnimated', this.totalTickets, 800);
        this.animateCounter('openTicketsAnimated', this.openTickets, 700);
        this.animateCounter('inProgressTicketsAnimated', this.inProgressTickets, 700);
        this.animateCounter('resolvedTicketsAnimated', this.resolvedTickets, 700);
        this.animateCounter('divisionsCountAnimated', this.divisionsCount, 600);

        // === Charts ===
        this.buildTicketsByDivisionBar(data.ticketsByDivision || {});
        this.buildTicketsByStatusDonut(data.ticketsByStatus || {});
        this.buildMonthlyResolutionLine(
          this.viewMode === 'monthly' ? data.monthlyAvgResolutionTimeHours || {} : data.dailyAvgResolutionTimeHours|| {},
          );
        this.buildCreationClosureTimeline(
          this.viewMode === 'monthly' ? data.monthlyCreations || {} : data.dailyCreations || {},
          this.viewMode === 'monthly' ? data.monthlyClosures || {} : data.dailyClosures || {}
        );

        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Impossible de charger les statistiques des tickets.';
        this.isLoading = false;
      }
    });
  }

  // ======= Chart Builders =======
  private buildTicketsByDivisionBar(map: Record<string, number>): void {
    this.ticketsByDivisionBarData = {
      labels: Object.keys(map),
      datasets: [{
        label: 'Tickets',
        data: Object.values(map),
        borderRadius: 10,
        backgroundColor: this.palette[0]
      }]
    };
  }

  private buildTicketsByStatusDonut(map: Record<string, number>): void {
    this.ticketsByStatusDonutData = {
      labels: Object.keys(map),
      datasets: [{
        data: Object.values(map),
        backgroundColor: this.generateColors(Object.keys(map).length),
        hoverOffset: 6
      }]
    };
  }

  private buildMonthlyResolutionLine(map: Record<string, number>): void {
    this.monthlyResolutionLineData = {
      labels: Object.keys(map),
      datasets: [{
        label: 'Temps moyen de résolution',
        data: Object.values(map),
        borderColor: this.palette[2],
        backgroundColor: (ctx) => this.linear(ctx, this.palette[2]),
        fill: true,
        tension: 0.3,
        pointRadius: 3
      }]
    };
  }

  private buildCreationClosureTimeline(creations: Record<string, number>, closures: Record<string, number>): void {
    const labels = Array.from(new Set([...Object.keys(creations), ...Object.keys(closures)])).sort();
    const created = labels.map(l => creations[l] || 0);
    const closed = labels.map(l => closures[l] || 0);

    this.creationClosureTimelineData = {
      labels,
      datasets: [
        {
          label: 'Créations',
          data: created,
          borderColor: this.palette[0],
          backgroundColor: (ctx) => this.linear(ctx, this.palette[0]),
          fill: true,
          tension: 0.35,
          pointRadius: 2
        },
        {
          label: 'Fermetures',
          data: closed,
          borderColor: this.palette[3],
          backgroundColor: (ctx) => this.linear(ctx, this.palette[3]),
          fill: true,
          tension: 0.35,
          pointRadius: 2
        }
      ]
    };
  }

  // ======= Chart Options =======
  private baseBarOptions(): ChartOptions<'bar'> {
    return {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { precision: 0 } }
      },
      plugins: {
        legend: { display: false },
        tooltip: { mode: 'index', intersect: false }
      }
    };
  }

  private baseDonutOptions(extra: Partial<ChartOptions<'doughnut'>> = {}): ChartOptions<'doughnut'> {
    return {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '55%',
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true } },
        tooltip: { callbacks: { label: (ctx) => ` ${ctx.label}: ${ctx.parsed}` } }
      },
      ...extra
    };
  }

  private baseLineOptions(): ChartOptions<'line'> {
    return {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        x: { grid: { display: false } },
        y: { grid: { color: 'rgba(0,0,0,0.06)' }, ticks: { precision: 0 } }
      },
      plugins: {
        legend: { position: 'top' },
        tooltip: { mode: 'index', intersect: false }
      },
      elements: {
        line: { borderWidth: 3 }
      }
    };
  }

  // ======= Utils =======
  private generateColors(n: number): string[] {
    return Array.from({ length: n }, (_, i) => this.palette[i % this.palette.length]);
  }

  private linear(ctx: any, color: string) {
    const { chart } = ctx;
    const { ctx: c, chartArea } = chart;
    if (!chartArea) return color;
    const g = c.createLinearGradient(0, chartArea.top, 0, chartArea.bottom);
    g.addColorStop(0, this.hexToRgba(color, 0.25));
    g.addColorStop(1, this.hexToRgba(color, 0.05));
    return g;
  }

  private hexToRgba(hex: string, alpha: number) {
    const c = hex.replace('#', '');
    const bigint = parseInt(c, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `rgba(${r},${g},${b},${alpha})`;
  }

  private animateCounter<K extends keyof this>(key: K, end: number, duration = 800) {
    const startVal = Number(this[key]) || 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      (this as any)[key] = Math.round(startVal + (end - startVal) * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  setViewMode(type:string) {
    if (this.stats) {
      if (type === 'creationClosure') {
        this.buildCreationClosureTimeline(
          this.viewMode === 'monthly' ? this.stats.monthlyCreations || {} : this.stats.dailyCreations || {},
          this.viewMode === 'monthly' ? this.stats.monthlyClosures || {} : this.stats.dailyClosures || {}
        );
      }else {
        this.buildMonthlyResolutionLine(
          this.viewMode === 'monthly' ? this.stats.monthlyAvgResolutionTimeHours || {} : this.stats.dailyAvgResolutionTimeHours|| {},
        );
      }
    }
  }


  //👉 Fonction d’export
  exportExcel() {
    if (!this.stats) {
      this.errorMessage = "Aucune donnée à exporter.";
      return;
    }

    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet('Tickets Stats');

    // ===== Tickets par statut =====
    worksheet.addRow(['Tickets par statut']);
    worksheet.addRow(['Statut', 'Nombre']);
    Object.entries(this.stats.ticketsByStatus || {}).forEach(([status, count]) => {
      worksheet.addRow([status, count]);
    });

    worksheet.addRow([]); // ligne vide

    // ===== Tickets par division =====
    worksheet.addRow(['Tickets par division']);
    worksheet.addRow(['Division', 'Nombre']);
    Object.entries(this.stats.ticketsByDivision || {}).forEach(([division, count]) => {
      worksheet.addRow([division, count]);
    });

    worksheet.addRow([]);

    // ===== Temps moyen de résolution =====
    worksheet.addRow(['Temps moyen de résolution (heures)']);
    worksheet.addRow(['Période', 'Durée moyenne']);
    const resolutionMap = this.viewMode === 'monthly'
      ? this.stats.monthlyAvgResolutionTimeHours || {}
      : this.stats.dailyAvgResolutionTimeHours || {};
    Object.entries(resolutionMap).forEach(([period, hours]) => {
      worksheet.addRow([period, hours]);
    });

    worksheet.addRow([]);

    // ===== Créations & Fermetures =====
    worksheet.addRow(['Créations & Fermetures']);
    worksheet.addRow(['Date', 'Créations', 'Fermetures']);
    const labels = Array.from(
      new Set([
        ...Object.keys(this.viewMode === 'monthly' ? this.stats.monthlyCreations || {} : this.stats.dailyCreations || {}),
        ...Object.keys(this.viewMode === 'monthly' ? this.stats.monthlyClosures || {} : this.stats.dailyClosures || {})
      ])
    ).sort();

    labels.forEach(label => {
      const creations = this.viewMode === 'monthly' ? (this.stats?.monthlyCreations?.[label] || 0) : (this.stats?.dailyCreations?.[label] || 0);
      const closures = this.viewMode === 'monthly' ? (this.stats?.monthlyClosures?.[label] || 0) : (this.stats?.dailyClosures?.[label] || 0);
      worksheet.addRow([label, creations, closures]);
    });

    // ===== Mise en forme simple =====
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1 || row.getCell(1).value?.toString().includes('Tickets') || row.getCell(1).value?.toString().includes('Temps') || row.getCell(1).value?.toString().includes('Créations')) {
        row.font = { bold: true };
      }
    });

    // ===== Export =====
    workbook.xlsx.writeBuffer().then((buffer) => {
      saveAs(new Blob([buffer]), 'tickets-stats.xlsx');
    });
  }

}
