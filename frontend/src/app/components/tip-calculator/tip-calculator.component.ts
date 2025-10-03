import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';

@Component({
  selector: 'app-tip-calculator',
  templateUrl: './tip-calculator.component.html',
  styleUrls: ['./tip-calculator.component.css']
})
export class TipCalculatorComponent implements OnInit {
  @Input() subtotal: number = 0;
  @Output() tipCalculated = new EventEmitter<number>();
  
  tipPercentage: number = 15;
  customTipPercentage: number = 0;
  useCustomTip: boolean = false;
  
  tipPresets = [
    { label: 'No Tip', value: 0 },
    { label: '10%', value: 10 },
    { label: '15%', value: 15 },
    { label: '18%', value: 18 },
    { label: '20%', value: 20 },
    { label: '25%', value: 25 }
  ];

  ngOnInit(): void {
    this.calculateTip();
  }

  get tipAmount(): number {
    const percentage = this.useCustomTip ? this.customTipPercentage : this.tipPercentage;
    return this.subtotal * (percentage / 100);
  }

  get total(): number {
    return this.subtotal + this.tipAmount;
  }

  selectTipPreset(percentage: number): void {
    this.useCustomTip = false;
    this.tipPercentage = percentage;
    this.calculateTip();
  }

  enableCustomTip(): void {
    this.useCustomTip = true;
    this.customTipPercentage = this.tipPercentage;
  }

  updateCustomTip(): void {
    if (this.customTipPercentage < 0) {
      this.customTipPercentage = 0;
    } else if (this.customTipPercentage > 100) {
      this.customTipPercentage = 100;
    }
    this.calculateTip();
  }

  private calculateTip(): void {
    this.tipCalculated.emit(this.tipAmount);
  }

  formatCurrency(amount: number): string {
    return amount.toFixed(2);
  }
}
