import './Stats.css';

interface StatsProps {
  count: number;
}

function Stats({ count }: StatsProps) {
  return (
    <div className="stats">
      {count} tâche{count > 1 ? 's' : ''} en cours
    </div>
  );
}

export default Stats;
