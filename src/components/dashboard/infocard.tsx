interface Props { title: string; value: number; }

const InfoCard: React.FC<Props> = ({title, value}) => (
  <div className="bg-white rounded-xl p-4 shadow">
    <div className="text-sm text-gray-600">{title}</div>
    <div className="text-3xl font-bold mt-2">{value}</div>
  </div>
);
export default InfoCard;
