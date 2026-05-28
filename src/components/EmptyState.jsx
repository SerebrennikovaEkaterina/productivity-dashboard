function EmptyState({
  icon: Icon,
  title,
  description,
}) {
  return (
    <div
      className="
        flex
        flex-col
        items-center
        justify-center
        py-12
        text-center
      "
    >
      <Icon
        size={48}
        className="text-gray-300 mb-4"
      />

      <h3
        className="
          text-xl
          font-semibold
          text-gray-800
          mb-2
        "
      >
        {title}
      </h3>

      <p className="text-gray-500">
        {description}
      </p>
      
    </div>
  )
}

export default EmptyState