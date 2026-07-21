import { Input } from "../input"
import { Button } from "../button"

const SearchBar = ({ value, onChange, onSearch }) => {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center">
      <Input
        value={value}
        onChange={onChange}
        placeholder="Search guest or date"
        className="max-w-sm"
      />
      <Button onClick={onSearch}>Search</Button>
    </div>
  )
}

export default SearchBar