import { claimTask } from '../../api/talent';

const STATUS_CLASS = {
  Open:      'status-badge-Open',
  Claimed:   'status-badge-Claimed',
  Submitted: 'status-badge-Submitted',
  Approved:  'status-badge-Approved',
  Rejected:  'status-badge-Rejected',
};

// Returns a { label, className } badge for tasks due within 24h or already overdue
const getDueBadge = (dueDate) => {
  if (!dueDate) return null;
  const due = new Date(dueDate);
  if (isNaN(due)) return null;

  const diffHours = (due - new Date()) / (1000 * 60 * 60);

  if (diffHours < 0) return { label: 'Overdue', className: 'badge-overdue' };
  if (diffHours <= 24) return { label: 'Due Soon', className: 'badge-due-soon' };
  return null;
};

const TaskCard = ({ task, showClaimButton = false, onClaimed }) => {
 const dueBadge = getDueBadge(task.dueDate);
  const handleClaim = async () => {
    try {
      await claimTask(task._id);
      if (onClaimed) onClaimed();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to claim task');
    }
  };

  return (
    <div className="bg-bg-card border border-border rounded-xl p-5 flex flex-col gap-3 hover:border-border-light hover:-translate-y-0.5 transition-all cursor-default">

      {/* Header: title + status */}
      <div className="flex items-start justify-between gap-2.5">
        <p className="text-[15px] font-semibold text-text-primary leading-snug">{task.title || 'Untitled Task'}</p>
        {task.status && (
          <span className={`shrink-0 inline-block px-2.5 py-[3px] rounded-full text-[11px] font-semibold tracking-[0.3px] ${STATUS_CLASS[task.status] || ''}`}>
            {task.status}
          </span>
        )}
      </div>

      
      {task.description && (
        <p className="text-[13px] text-text-muted leading-relaxed">{task.description}</p>
      )}

      {/* Meta row */}
      <div className="flex items-center justify-between flex-wrap gap-2 mt-auto">
        
        <span className="text-[12px] text-text-faint flex items-center gap-1.5">
          {task.dueDate ? `Due: ${task.dueDate}` : 'No due date'}
          {dueBadge && (
            <span className={`inline-block px-2 py-[2px] rounded-full text-[10px] font-semibold tracking-[0.3px] ${dueBadge.className}`}>
              {dueBadge.label}
            </span>
          )}
        </span>
        {task.createdBy?.name && (
          <span className="text-[12px] text-text-faint">By {task.createdBy.name}</span>
        )}
      </div>

      {showClaimButton && (
        <button onClick={handleClaim}
          className="w-full py-2.5 rounded-lg border-none text-[13px] font-semibold text-white cursor-pointer btn-gradient font-sans mt-1">
          Claim Task →
        </button>
      )}
    </div>
  );
};

export default TaskCard;
