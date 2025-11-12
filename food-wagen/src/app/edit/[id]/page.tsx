// src/app/edit/[id]/page.tsx
"use client";

import EditFoodModal from "../../../components/EditFoodModal/page";
import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { useFoods } from "../../../hooks/useFoods";

export default function EditPage() {
  const [isOpen, setIsOpen] = useState(true);
  const router = useRouter();
  const { id } = useParams();
  const { refresh } = useFoods();

  const handleSuccess = () => {
    refresh();
    router.push("/");
  };

  const handleClose = () => {
    router.push("/");
  };

  return (
    <EditFoodModal
      id={id as string}
      isOpen={isOpen}
      onClose={handleClose}
      onSuccess={handleSuccess}
    />
  );
}
