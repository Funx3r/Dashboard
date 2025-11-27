const SearchBar = ({ value, onChange }: {value:string, onChange:(s:string)=>void}) => (
  <div className="flex items-center gap-2">
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder="Telusuri" className="px-3 py-2 rounded-full border" />
  </div>
);
export default SearchBar;
