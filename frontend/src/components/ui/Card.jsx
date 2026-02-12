export function Card({ title, children }) {
  return (
    <div>
      
      {title && (
        <h2 className="text-lg font-semibold text-gray-800 mb-4">
          {title}
        </h2>
      )}

      <div>
        {children}
      </div>

    </div>
  );
}
