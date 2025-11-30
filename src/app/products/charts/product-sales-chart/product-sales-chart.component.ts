import {Component, Input, OnChanges, SimpleChanges} from '@angular/core';
import {ChartConfiguration} from 'chart.js';
import {BaseChartDirective} from 'ng2-charts';

@Component({
  selector: 'app-product-sales-chart',
  standalone: true,
  imports: [BaseChartDirective],
  templateUrl: './product-sales-chart.component.html',
  styleUrls: ['./product-sales-chart.component.scss']
})
export class ProductSalesChartComponent implements OnChanges {
  @Input() salesPerMonth: { month: string; sales: number }[] = [];

  public salesChartData: ChartConfiguration<'line'>['data'] = {
    labels: [],
    datasets: [
      {
        data: [],
        label: 'Sales',
        borderColor: 'rgba(75, 192, 192, 1)',
        backgroundColor: 'rgba(75, 192, 192, 0.2)',
        tension: 0.4,
        fill: true
      }
    ]
  };

  public salesChartOptions: ChartConfiguration<'line'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        }
      }
    }
  };

  public chartType: 'line' = 'line';

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['salesPerMonth'] && this.salesPerMonth) {
      this.updateChart();
    }
  }

  private updateChart(): void {
    const salesData = this.salesPerMonth || [];

    this.salesChartData = {
      labels: salesData.map(item => item.month),
      datasets: [
        {
          ...this.salesChartData.datasets[0],
          data: salesData.map(item => item.sales),
        }
      ]
    };
  }
}
