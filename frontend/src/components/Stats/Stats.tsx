import './Stats.css';

interface StatsProps {
  /**
   * Number of remaining tasks to display.
   */
  count: number;
}

/**
 * Component displaying the number of remaining tasks.
 *
 * Example: "3 tâches en cours"
 */
function Stats({ count }: StatsProps) {
  return (
    <div className="stats">
      {count} tâche{count > 1 ? 's' : ''} en cours
    </div>
  );
}

export default Stats;
