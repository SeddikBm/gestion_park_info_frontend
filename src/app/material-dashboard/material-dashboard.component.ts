import {AfterViewInit, Component, OnInit} from '@angular/core';
import {MaterialStats} from '../../model/materialStats';
import {ChartConfiguration, ChartOptions} from 'chart.js';
import {MaterialService} from '../services/material.service';
import { Chart, registerables, Plugin } from 'chart.js';
import {Workbook} from 'exceljs';
import {saveAs} from 'file-saver';
Chart.register(...registerables);


@Component({
  selector: 'app-material-dashboard',
  standalone: false,
  templateUrl: './material-dashboard.component.html',
  styleUrl: './material-dashboard.component.css'
})
export class MaterialDashboardComponent implements OnInit, AfterViewInit {

  isLoading = true;
  errorMessage = '';
  stats?: MaterialStats;
  lastUpdated = new Date();
  viewMode: 'daily' | 'monthly' = 'daily';

  // KPI values + animated mirrors
  totalInStock = 0;
  totalInStockAnimated = 0;

  totalMaterial = 0;
  totalMaterialAnimated = 0;

  divisionsCount = 0;
  divisionsCountAnimated = 0;

  categoriesCount = 0;
  categoriesCountAnimated = 0;

  countAffectedMaterial = 0;
  countAffectedMaterialAnimated = 0;

  // Charts (ng2-charts)
  divisionBarData: ChartConfiguration<'bar'>['data'] = { labels: [], datasets: [] };
  divisionBarOptions: ChartOptions<'bar'> = this.baseBarOptions();

  categoryDonutData: ChartConfiguration<'doughnut'>['data'] = { labels: [], datasets: [] };
  categoryDonutOptions: ChartOptions<'doughnut'> = this.baseDonutOptions();

  healthRadialData: ChartConfiguration<'doughnut'>['data'] = { labels: [], datasets: [] };
  healthRadialOptions: ChartOptions<'doughnut'> = this.baseDonutOptions({ cutout: '70%'});

  timelineAreaData: ChartConfiguration<'line'>['data'] = { labels: [], datasets: [] };
  timelineAreaOptions: ChartOptions<'line'> = this.baseLineOptions();

  // soft palette
  private palette = ['#4c6ef5','#22b8cf','#51cf66','#fab005','#f76707','#845ef7','#ff6b6b','#82c91e'];

  // Plugin shadow subtile
  private shadowPlugin: Plugin = {
    id: 'softShadow',
    beforeDatasetsDraw: (chart:any) => {
      const { ctx } = chart;
      ctx.save();
      ctx.shadowColor = 'rgba(13,110,253,0.15)';
      ctx.shadowBlur = 8;
      ctx.shadowOffsetY = 4;
    },
    afterDatasetsDraw: (chart:any) => {
      chart.ctx.restore();
    }
  };

  constructor(private materialService: MaterialService) {}

  ngOnInit(): void {
    this.loadStats();
  }

  ngAfterViewInit(): void {
    // Optionnel : plugins globaux
    Chart.register(this.shadowPlugin);
  }

  // ======= Load & Build =======

  private loadStats(): void {
    this.isLoading = true;
    this.materialService.getMaterialStats().subscribe({
      next: (data) => {
        this.stats = data;
        this.lastUpdated = new Date();

        // KPI
        this.totalInStock = data.totalInStock || 0;
        this.countAffectedMaterial = data.countAffectedMaterial || 0;
        this.totalMaterial = data.countMaterial || 0;
        this.divisionsCount = Object.keys(data.distributionByDivision || {}).length;
        this.categoriesCount = Object.keys(data.distributionByCategory || {}).length;

        // animate counters
        this.animateCounter('totalInStockAnimated', this.totalInStock, 700);
        this.animateCounter('countAffectedMaterialAnimated',  this.countAffectedMaterial, 700);
        this.animateCounter('totalMaterialAnimated',  this.totalMaterial, 700);
        this.animateCounter('divisionsCountAnimated', this.divisionsCount, 600);
        this.animateCounter('categoriesCountAnimated', this.categoriesCount, 600);


        // Charts
        this.buildDivisionBar(data.distributionByDivision || {});
        this.buildCategoryDonut(data.distributionByCategory || {});
        this.buildHealthRadial(data.distributionByHealthStatus || {});
        this.buildTimelineArea(
            this.viewMode === 'monthly' ? data.monthlyAssignment || {} : data.dailyAssignment || {},
            this.viewMode === 'monthly' ? data.monthlyReturnAssignment || {} : data.dailyReturnAssignment || {}
        );

        this.isLoading = false;
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Impossible de charger les statistiques.';
        this.isLoading = false;
      }
    });
  }

  // ======= Builders =======

  private buildDivisionBar(map: Record<string, number>): void {
    const labels = Object.keys(map);
    const values = Object.values(map);

    this.divisionBarData = {
      labels,
      datasets: [{
        label: 'Matériels',
        data: values,
        borderRadius: 10,
        backgroundColor: this.palette[0]
      }]
    };
  }

  private buildCategoryDonut(map: Record<string, number>): void {
    const labels = Object.keys(map);
    const values = Object.values(map);

    this.categoryDonutData = {
      labels,
      datasets: [{
        data: values,
        backgroundColor: this.generateColors(values.length),
        hoverOffset: 6
      }]
    };
  }

  private buildHealthRadial(map: Record<string, number>): void {
    const labels = Object.keys(map);
    const values = Object.values(map);

    this.healthRadialData = {
      labels,
      datasets: [{
        data: values,
        backgroundColor: this.generateColors(values.length),
        hoverOffset: 6
      }]
    };
  }

  private buildTimelineArea(assign: Record<string, number>, returns: Record<string, number>): void {
    const labels = Array.from(new Set([...Object.keys(assign), ...Object.keys(returns)])).sort();
    const a = labels.map(l => assign[l] || 0);
    const r = labels.map(l => returns[l] || 0);

    this.timelineAreaData = {
      labels,
      datasets: [
        {
          label: 'Affectations',
          data: a,
          borderColor: this.palette[0],
          backgroundColor: (ctx) => this.linear(ctx, this.palette[0]),
          fill: true,
          tension: 0.35,
          pointRadius: 2
        },
        {
          label: 'Retours',
          data: r,
          borderColor: this.palette[2],
          backgroundColor: (ctx) => this.linear(ctx, this.palette[2]),
          fill: true,
          tension: 0.35,
          pointRadius: 2
        }
      ]
    };
  }

  // ======= Options helpers =======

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
        line: { borderWidth: 3 },

      }
    };
  }

  // ======= Utils =======

  private generateColors(n: number): string[] {
    return Array.from({ length: n }, (_, i) => this.palette[i % this.palette.length]);
  }

  /** Dégradé vertical doux pour les aires */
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

  /** Animation de compteur (sans dépendance) */
  private animateCounter<K extends keyof this>(key: K, end: number, duration = 800) {
    const startVal = Number(this[key]) || 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3); // easeOutCubic
      (this as any)[key] = Math.round(startVal + (end - startVal) * eased);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  setViewMode() {
    if (this.stats) {
      this.buildTimelineArea(
          this.viewMode === 'monthly' ? this.stats.monthlyAssignment || {} : this.stats.dailyAssignment || {},
          this.viewMode === 'monthly' ? this.stats.monthlyReturnAssignment || {} : this.stats.dailyReturnAssignment || {}
      );
    }
  }

  //👉 Fonction d’export
  exportExcel() {
    if (!this.stats) {
      this.errorMessage = "Aucune donnée à exporter.";
      return;
    }

    const workbook = new Workbook();
    const worksheet = workbook.addWorksheet('Material Stats');

    // ===== Tickets par statut =====
    worksheet.addRow(['Matériaux par division']);
    worksheet.addRow(['Division', 'Nombre']);
    Object.entries(this.stats.distributionByDivision || {}).forEach(([division, count]) => {
      worksheet.addRow([division, count]);
    });

    worksheet.addRow([]); // ligne vide

    // ===== Tickets par division =====
    worksheet.addRow(['Matériaux par catégorie']);
    worksheet.addRow(['Catégorie', 'Nombre']);
    Object.entries(this.stats.distributionByCategory || {}).forEach(([category, count]) => {
      worksheet.addRow([category, count]);
    });

    worksheet.addRow([]);

    // ===== Temps moyen de résolution =====
    worksheet.addRow(['Matériaux par état de santé']);
    worksheet.addRow(['état de santé', 'Nombre']);
    Object.entries(this.stats.distributionByHealthStatus || {}).forEach(([healthStatus, count]) => {
      worksheet.addRow([healthStatus, count]);
    });

    worksheet.addRow([]);

    // ===== Créations & Fermetures =====
    worksheet.addRow(['Affectations & Retours']);
    worksheet.addRow(['Date', 'Affectations', 'Retours']);
    const labels = Array.from(
      new Set([
        ...Object.keys(this.viewMode === 'monthly' ? this.stats.monthlyAssignment || {} : this.stats.dailyAssignment || {}),
        ...Object.keys(this.viewMode === 'monthly' ? this.stats.monthlyReturnAssignment || {} : this.stats.dailyReturnAssignment || {})
      ])
    ).sort();

    labels.forEach(label => {
      const assignments = this.viewMode === 'monthly' ? (this.stats?.monthlyAssignment?.[label] || 0) : (this.stats?.dailyAssignment?.[label] || 0);
      const returns = this.viewMode === 'monthly' ? (this.stats?.monthlyReturnAssignment?.[label] || 0) : (this.stats?.dailyReturnAssignment?.[label] || 0);
      worksheet.addRow([label, assignments, returns]);
    });

    // ===== Mise en forme simple =====
    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1 || row.getCell(1).value?.toString().includes('Matériaux') || row.getCell(1).value?.toString().includes('Affectations')) {
        row.font = { bold: true };
      }
    });

    // ===== Export =====
    workbook.xlsx.writeBuffer().then((buffer) => {
      saveAs(new Blob([buffer]), 'material-stats.xlsx');
    });
  }

}
