import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';

const COLORS = ['#f97316', '#2563eb', '#16a34a', '#db2777', '#0ea5e9', '#9333ea', '#ca8a04', '#14b8a6', '#475569', '#dc2626'];

function VoteResults({ votes, totalVotes, leadingParty }) {
  const chartData = Object.entries(votes)
    .map(([name, value]) => ({ name, value }))
    .filter((item) => item.value > 0);

  return (
    <section className="results-panel" aria-label="Live voting results">
      <div>
        <h3>Live Results Dashboard</h3>
        <p className="total">Total Votes: {totalVotes}</p>
        <p className="leader-text">
          {leadingParty ? `Current Leader: ${leadingParty.name} (${leadingParty.votes} votes)` : 'No votes yet'}
        </p>
      </div>

      <div className="chart-card">
        {chartData.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={chartData} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3} dataKey="value" label>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <p className="chart-empty">Chart will appear after the first vote.</p>
        )}
      </div>
    </section>
  );
}

export default VoteResults;
