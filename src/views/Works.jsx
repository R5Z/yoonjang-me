import WorksGrid from '../components/WorksGrid';
import works from '../../data/works.json';

const Works = () => {
  return (
    <div className="works-container">
      {/* 떠다니는 원들 (기존 그대로) */}
      <div className="floating-circle circle-1"></div>
      <div className="floating-circle circle-2"></div>
      <div className="floating-circle circle-3"></div>

      <WorksGrid works={works} />
    </div>
  );
};

export default Works;