import { Link } from 'react-router-dom';

export default function AnnouncementBar() {
  return (
    <div className="bg-plum text-blush text-center text-xs sm:text-[13px] py-2 px-4">
      <Link to="/?occasion=sale" className="font-tag tracking-[0.08em] hover:underline underline-offset-2">
        OUR SEASONAL SALE IS LIVE — UP TO 40% OFF, ACROSS EVERY SHOP →
      </Link>
    </div>
  );
}
