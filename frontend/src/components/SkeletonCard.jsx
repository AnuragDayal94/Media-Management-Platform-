function SkeletonCard() {

  return (

    <div
      className="
      bg-white
      rounded-xl
      border
      border-slate-200
      shadow-sm
      overflow-hidden
      animate-pulse
      "
    >

      <div
        className="
        h-72
        bg-slate-200
        "
      />

      <div className="p-5">

        <div
          className="
          h-4
          bg-slate-200
          rounded
          w-3/4
          mb-3
          "
        />

        <div
          className="
          h-4
          bg-slate-200
          rounded
          w-1/2
          mb-3
          "
        />

        <div
          className="
          h-10
          bg-slate-200
          rounded-lg
          "
        />

      </div>

    </div>

  );

}

export default SkeletonCard;