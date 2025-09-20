import '../assets/css/ApplyFormModal.css'; // 스타일을 별도 파일로 분리할 경우

interface ApplyFormModalProps {
    close: (result: boolean) => void;
    title?: string;
}

interface SelectOption {
    value: string;
    label: string;
}

function ApplyFormModal ({ close, title }: ApplyFormModalProps)  {

    const options: SelectOption[] = [
        { value: '0', label: '0~3년' },
        { value: '1', label: '4~7년' },
        { value: '2', label: '8년 이상' },
    ];

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        console.log('submit');
        close(true);
    }

    return (
        <>
            {/* 배경 오버레이 */}
            <div className="modal-overlay" onClick={() => close(false)} />

            {/* 모달 본체 */}
            <div className="modal-content">
                <div className="modal-header">
                    <h2>{title}</h2>
                    <button className="modal-close" onClick={() => close(true)}>
                        ✕
                    </button>
                </div>
                <div className="modal-body">
                    <form onSubmit={handleSubmit}>
                        <strong>이메일과 FE 경력 연차 등 간단한 정보를 입력해주세요.</strong>
                        <div>
                            <label
                                htmlFor="name"
                                className="label"
                            >
                                이름 / 닉네임
                            </label>
                            <input
                                type="text"
                                id="name"
                                className="input"
                                aria-label="이름이나 닉네임을 입력해주세요"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="email"
                                className="label"
                            >
                                이메일
                            </label>
                            <input
                                type="text"
                                id="email"
                                className="input"
                                aria-label="이메일을 입력해주세요"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="experienceYear"
                                className="label"
                            >
                                FE 경력 연차
                            </label>
                            <select id="experienceYear" aria-label="FE 경력 연차를 선택해주세요">
                                <option value="">선택하세요</option>
                                {options.map(option => (
                                    <option key={option.value} value={option.value}>
                                        {option.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label
                                htmlFor="githubLink"
                                className="label"
                            >
                                GitHub 링크 (선택)
                            </label>
                            <input
                                type="text"
                                id="githubLink"
                                className="input"
                                aria-label="Github 링크를 선택해주세요"
                            />
                        </div>
                        <div className="btn-box">
                            <button
                                type="button"
                                onClick={() => close(false)}
                            >
                                <span className="btn-inner">취소</span>
                            </button>
                            <button
                                type="submit"
                            >
                                <span className="btn-inner">제출하기</span>
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
};

export default ApplyFormModal;