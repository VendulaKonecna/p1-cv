import './jobItem.css';

const JobItem = ({ title, period, ...props }) => {
  return (
    <li className="work-item" {...props}>
      <div className="work-item-content">
        <span className="work-item-title">{title}</span>
        <span className="work-item-period">{period}</span>
      </div>
    </li>
  );
};

export default JobItem;
