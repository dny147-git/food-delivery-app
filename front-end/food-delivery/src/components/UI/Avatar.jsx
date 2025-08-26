const Avatar = ({ name = "Person" }) => {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();
  return (
    <div className="w-10 h-10 flex items-center cursor-pointer justify-center bg-[#ccc] text-white rounded-full font-bold">
      {initials}
    </div>
  );
};

export default Avatar;
