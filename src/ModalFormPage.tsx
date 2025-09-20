import {useState} from "react";

import useModal from "./features/modal/useModal";
import ApplyFormModal from "./features/ApplyFormModal";

const ModalFormPage = () => {
  const {openModal} = useModal();

  async function handleOpenModal() {
    const result = await openModal((close) => <ApplyFormModal title={"신청 폼"} close={close}/>);
  };

  return (
      <div className="App">
        <h1>FE Code Challenge:: 접근성 모달폼</h1>
        <button onClick={handleOpenModal}>
          신청 폼 작성하기
        </button>
      </div>
  );
};

export default ModalFormPage;
