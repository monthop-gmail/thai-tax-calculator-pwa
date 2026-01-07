import React, { useState, useMemo } from 'react';
import { calculateTax, Deductions, THAI_TAX_BRACKETS } from './logic/taxCalculator';
import {
    Calculator,
    Wallet,
    ShieldCheck,
    Heart,
    TrendingDown,
    ChevronRight,
    Info
} from 'lucide-react';

const App = () => {
    const [monthlySalary, setMonthlySalary] = useState<number>(30000);
    const [otherAnnualIncome, setOtherAnnualIncome] = useState<number>(0);
    const [deductions, setDeductions] = useState<Deductions>({
        personal: 60000,
        spouse: 0,
        children: 0,
        parents: 0,
        socialSecurity: 9000,
        providentFund: 0,
        insurance: 0,
        retirementFunds: 0,
        homeLoanInterest: 0,
        other: 0,
    });

    const annualIncome = useMemo(() => (monthlySalary * 12) + otherAnnualIncome, [monthlySalary, otherAnnualIncome]);

    const results = useMemo(() => calculateTax(annualIncome, deductions), [annualIncome, deductions]);

    const updateDeduction = (key: keyof Deductions, value: number) => {
        setDeductions(prev => ({ ...prev, [key]: value }));
    };

    const formatBaht = (val: number) => {
        return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB' }).format(val);
    };

    return (
        <div className="container">
            <header style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <h1>Thai Tax Calculator</h1>
                <p style={{ color: 'var(--text-muted)' }}>คำนวณภาษีเงินได้บุคคลธรรมดา 2567-2568</p>
            </header>

            <div className="grid">
                <section className="glass-card">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
                        <Wallet style={{ color: 'var(--primary)' }} />
                        <h2 style={{ fontSize: '1.25rem' }}>ข้อมูลรายได้</h2>
                    </div>

                    <div className="input-group">
                        <label>เงินเดือนรายเดือน (บาท)</label>
                        <input
                            type="number"
                            value={monthlySalary}
                            onChange={(e) => setMonthlySalary(Number(e.target.value))}
                            placeholder="0"
                        />
                    </div>

                    <div className="input-group">
                        <label>รายได้อื่นๆ ทั้งปี (บาท)</label>
                        <input
                            type="number"
                            value={otherAnnualIncome}
                            onChange={(e) => setOtherAnnualIncome(Number(e.target.value))}
                            placeholder="0"
                        />
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', margin: '2.5rem 0 1.5rem 0' }}>
                        <ShieldCheck style={{ color: 'var(--primary)' }} />
                        <h2 style={{ fontSize: '1.25rem' }}>ค่าลดหย่อน</h2>
                    </div>

                    <div className="input-group">
                        <label>ส่วนตัว (60,000 บาท - อัตโนมัติ)</label>
                        <input type="number" value={deductions.personal} disabled />
                    </div>

                    <div className="input-group">
                        <label>ประกันสังคม (สูงสุด 9,000 บาท)</label>
                        <input
                            type="number"
                            value={deductions.socialSecurity}
                            onChange={(e) => updateDeduction('socialSecurity', Math.min(Number(e.target.value), 9000))}
                        />
                    </div>

                    <div className="input-group">
                        <label>เบี้ยประกันชีวิต (สูงสุด 100,000 บาท)</label>
                        <input
                            type="number"
                            value={deductions.insurance}
                            onChange={(e) => updateDeduction('insurance', Math.min(Number(e.target.value), 100000))}
                        />
                    </div>

                    <div className="input-group">
                        <label>เงินสะสมกองทุน (RMF/SSF - สูงสุด 500,000)</label>
                        <input
                            type="number"
                            value={deductions.retirementFunds}
                            onChange={(e) => updateDeduction('retirementFunds', Math.min(Number(e.target.value), 500000))}
                        />
                    </div>

                    <div className="input-group">
                        <label>ดอกเบี้ยกู้ยืมเพื่อที่อยู่อาศัย (สูงสุด 100,000)</label>
                        <input
                            type="number"
                            value={deductions.homeLoanInterest}
                            onChange={(e) => updateDeduction('homeLoanInterest', Math.min(Number(e.target.value), 100000))}
                        />
                    </div>
                </section>

                <section>
                    <div className="glass-card" style={{ marginBottom: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                            <Calculator style={{ color: '#fbbf24' }} />
                            <h2 style={{ fontSize: '1.25rem' }}>สรุปผลการคำนวณ</h2>
                        </div>

                        <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>ภาษีที่ต้องชำระทั้งปี</p>
                        <div className="tax-big">{formatBaht(results.totalTax)}</div>

                        <div style={{ marginTop: '2rem' }}>
                            <div className="summary-item">
                                <span>รายได้รวมทั้งปี</span>
                                <span>{formatBaht(results.annualIncome)}</span>
                            </div>
                            <div className="summary-item">
                                <span>ค่าใช้จ่ายและค่าลดหย่อนรวม</span>
                                <span style={{ color: '#ef4444' }}>- {formatBaht(results.incomeExpense + results.totalDeductions)}</span>
                            </div>
                            <div className="summary-item" style={{ borderBottom: 'none', fontWeight: 'bold' }}>
                                <span>เงินได้สุทธิ</span>
                                <span style={{ color: '#10b981' }}>{formatBaht(results.taxableIncome)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="glass-card">
                        <h3 style={{ fontSize: '1rem', marginBottom: '1.5rem' }}>การคำนวณตามลำดับขั้น</h3>
                        <div className="br-list">
                            {THAI_TAX_BRACKETS.map((bracket, i) => {
                                const breakdown = results.bracketBreakdown.find(b => b.min === bracket.min);
                                const isActive = breakdown && breakdown.taxableAmount > 0;
                                const percentage = breakdown ? (breakdown.taxableAmount / (bracket.max ? (bracket.max - bracket.min) : 5000000)) * 100 : 0;

                                return (
                                    <div key={i} style={{ opacity: isActive ? 1 : 0.4 }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', marginBottom: '0.25rem' }}>
                                            <span>ช่วง {formatBaht(bracket.min)} {bracket.max ? ` - ${formatBaht(bracket.max)}` : ' ขึ้นไป'}</span>
                                            <span style={{ fontWeight: 600 }}>{bracket.rate * 100}%</span>
                                        </div>
                                        <div className="br-item">
                                            <div className="br-fill" style={{ width: `${Math.min(percentage, 100)}%` }}></div>
                                        </div>
                                        {isActive && (
                                            <div style={{ textAlign: 'right', fontSize: '0.75rem', marginTop: '0.25rem', color: '#fbbf24' }}>
                                                ภาษี: {formatBaht(breakdown.taxAmount)}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div style={{ marginTop: '1.5rem', background: 'rgba(99, 102, 241, 0.1)', padding: '1rem', borderRadius: '1rem', border: '1px solid rgba(99, 102, 241, 0.2)', display: 'flex', gap: '0.75rem' }}>
                        <Info size={20} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                            * ข้อมูลอ้างอิงตามอัตราภาษีเงินได้บุคคลธรรมดา ปีภาษี 2567-2568 การคำนวณนี้เป็นการประมาณการเบื้องต้นเท่านั้น โปรดตรวจสอบความถูกต้องอีกครั้งในการยื่นภาษีจริง
                        </p>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default App;
