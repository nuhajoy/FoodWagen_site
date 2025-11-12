// src/app/add/page.tsx
"use client";

import AddFoodModal from "../../components/AddFoodModal/page";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useFoods } from "../../hooks/useFoods";

export default function AddPage() {
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();
  const { refresh } = useFoods();

  const handleSuccess = () => {
    refresh();
    router.push("/");
  };

  const handleClose = () => {
    router.push("/");
  };

  return (
    <AddFoodModal
      isOpen={isOpen}
      onClose={handleClose}
      onSuccess={handleSuccess}
    />
  );
}
