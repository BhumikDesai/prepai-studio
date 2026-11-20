import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const data = [
  { day: 'Mon', score: 65, questions: 12 },
  { day: 'Tue', score: 68, questions: 18 },
  { day: 'Wed', score: 72, questions: 15 },
  { day: 'Thu', score: 75, questions: 22 },
  { day: 'Fri', score: 78, questions: 28 },
  { day: 'Sat', score: 82, questions: 20 },
  { day: 'Sun', score: 85, questions: 25 },
];

export function ProgressChart() {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-display font-semibold">Weekly Progress</h3>
          <p className="text-sm text-muted-foreground">Your preparation score over time</p>
        </div>
        <div className="flex gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-primary" />
            <span className="text-muted-foreground">Score</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-accent" />
            <span className="text-muted-foreground">Questions</span>
          </div>
        </div>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(263 84% 51%)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(263 84% 51%)" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorQuestions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(187 92% 53%)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="hsl(187 92% 53%)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis 
              dataKey="day" 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: 'hsl(var(--card))',
                border: '1px solid hsl(var(--border))',
                borderRadius: '8px',
              }}
            />
            <Area 
              type="monotone" 
              dataKey="score" 
              stroke="hsl(263 84% 51%)" 
              fillOpacity={1} 
              fill="url(#colorScore)" 
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="questions" 
              stroke="hsl(187 92% 53%)" 
              fillOpacity={1} 
              fill="url(#colorQuestions)" 
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
