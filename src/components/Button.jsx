export default function Button({ className = "", ...props }) {
  return (
    <button
      type="button"
      className={`rounded-lg px-3 py-2 font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 disabled:cursor-not-allowed disabled:opacity-40 ${className}`}
      {...props}
    />
  )
}
