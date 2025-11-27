const Pagination = ({ total, page, onChange, pageSize }: any) => {
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return (
    <div className="flex justify-end items-center gap-2 mt-4">
      <button onClick={()=>onChange(Math.max(1, page-1))} disabled={page===1}>◀</button>
      <span>{page} / {totalPages}</span>
      <button onClick={()=>onChange(Math.min(totalPages, page+1))} disabled={page===totalPages}>▶</button>
    </div>
  );
};
export default Pagination;
