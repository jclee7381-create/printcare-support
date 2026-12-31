'use client'
import {useRef,useState} from 'react'
import {Printer,Headset,MonitorUp,ShieldCheck,ScanLine,Wifi,FileWarning,Download,BookOpen,ChevronDown,X,Copy,MousePointer2,MessageCircleMore,Check} from 'lucide-react'

const google='https://remotedesktop.google.com/support?hl=ko'
const samsung='https://www.samsung.com/sec/support/model/SL-X5230NR/'
const issues=[
 [Printer,'인쇄가 안 돼요','인쇄 대기열 · 오프라인',['복합기 화면에서 용지와 토너, 오류 메시지를 확인하세요.','Windows 설정에서 프린터 및 스캐너를 검색하고 사용 중인 복합기를 선택하세요.','인쇄 대기열을 열어 멈춘 본인 작업을 취소하고, 올바른 프린터를 선택해 한 장만 다시 인쇄하세요.']],
 [ScanLine,'스캔이 안 돼요','PC 스캔 · 폴더 전송',['원본을 올리고 복사 한 장이 되는지 확인하세요.','PC 스캔은 스캔 프로그램에서 해당 복합기가 선택됐는지 확인하세요.','폴더 전송은 대상 PC가 켜져 있는지, 저장 폴더가 이동했는지 확인하세요. 오류 문구를 상담원에게 알려주세요.']],
 [Wifi,'연결이 끊겼어요','네트워크 · IP 주소',['PC가 회사 네트워크에 연결되어 있는지 확인하세요.','복합기의 네트워크 케이블이 빠져 있지 않은지 살펴보세요.','다른 PC에서도 인쇄가 안 되는지 확인하고 복합기 화면의 IP 주소를 상담원과 대조하세요.']],
 [FileWarning,'용지가 걸렸어요','용지 걸림 · 급지 오류',['복합기 화면에 표시된 걸림 위치와 안내 그림을 확인하세요.','뜨거운 부분은 만지지 마세요. 용지가 쉽게 빠지지 않으면 작업을 멈추고 담당자에게 요청하세요.','덮개와 용지함을 닫은 후에도 메시지가 남으면 오류 코드를 상담원에게 알려주세요.']]
]
const receiving=['복합기를 사용하는 PC에서 아래 버튼으로 Chrome 원격 데스크톱을 여세요.','지원받기에서 필요한 프로그램을 설치하고 코드를 생성하세요. 일회용 코드는 직접 전화한 상담원에게만 알려주세요.','상담원 이메일을 확인하고 공유를 누르세요. PC 화면과 제어 권한이 공유됩니다. 상담이 끝나면 공유 중지를 누르세요.']
const giving=['고객에게 지원 페이지 주소를 안내하고 PC에 열린 개인 문서를 닫도록 요청하세요.','Chrome 원격 데스크톱의 지원하기에 고객이 불러준 일회용 코드를 입력하고 연결을 누르세요.','고객에게 상담원 이메일을 알려주고 승인을 기다리세요. 테스트 후 고객과 함께 공유 종료를 확인하세요.']
const faq=[
 ['원격지원 전에 무엇을 준비해야 하나요?','복합기를 사용하는 PC에서 Chrome을 열고 인터넷 연결을 확인하세요. Google 로그인이 필요할 수 있습니다. 개인정보가 보이는 창은 닫아 주세요.'],
 ['일회용 코드가 만료되면 어떻게 하나요?','Chrome 원격 데스크톱의 지원받기에서 새 코드를 생성해 통화 중인 상담원에게 알려주세요. 이전 코드는 다시 사용할 수 없습니다.'],
 ['회사 PC에서 설치가 차단돼요.','사내 전산 담당자에게 원격지원 프로그램 사용이 허용되는지 확인하세요. 설치가 어려우면 복합기 오류 문구를 전화로 알려주세요.'],
 ['원격지원을 직접 종료할 수 있나요?','네. 화면의 공유 중지를 누르면 언제든지 연결을 끊을 수 있습니다. 다시 연결하려면 새 코드와 승인이 필요합니다.']
]
export default function Home(){
 const dialog=useRef(null)
 const [mode,setMode]=useState(0)
 const [copy,setCopy]=useState('')
 function show(i){ setCopy('');setMode(i);dialog.current.showModal() }
 async function share(){
   const address=location.origin
   try{await navigator.clipboard.writeText(address);setCopy('주소 복사 완료')}catch{setCopy(address)}
 }
 return <>
 <header><div className="wrap bar">
 <a href="#" className="logo"><i><Printer/></i>프린트케어</a>
 <nav><a href="#remote">원격지원</a><a href="#help">문제 해결</a><a href="#files">다운로드</a><a href="#faq">자주 묻는 질문</a></nav>
 <button className="agent" onClick={()=>show(5)}><Headset/>상담원용</button>
 </div></header>
 <main className="wrap">
 <section id="remote">
 <div className="intro"><span className="badge">삼성 SL-X5230NR</span>
 <h1>복합기 원격지원</h1>
 <p>상담원과 통화 중이신가요?<br/>복합기를 사용하는 PC에서 원격지원을 시작하세요.</p>
 <button className="primary" onClick={()=>show(4)}><MonitorUp/>원격지원 시작하기</button>
 <small><ShieldCheck/>고객님이 승인한 후에만 연결됩니다.</small></div>
 <div className="art"><img src="/printer.svg" alt=""/><i className="bubble"><MessageCircleMore/></i><i className="cursor"><MousePointer2/></i></div>
 </section>
 <section id="help"><h2>어떤 문제가 있으신가요?</h2>
 <div className="grid">{issues.map(([Icon,title,sub],i)=><button key={title} onClick={()=>show(i)}><i><Icon/></i><strong>{title}</strong><span>{sub}</span></button>)}</div></section>
 <section id="files"><h2>드라이버 및 매뉴얼</h2>
 <div className="files">{[[Download,'드라이버 다운로드','인쇄 드라이버와 스캔 프로그램'],[BookOpen,'사용 설명서','제품 매뉴얼과 스캔 설정 가이드']].map(([Icon,title,sub])=><a key={title} href={samsung} target="_blank" rel="noreferrer"><Icon/><div><strong>{title}</strong><span>{sub}</span></div><em>삼성전자</em></a>)}</div></section>
 <section id="faq"><h2>자주 묻는 질문</h2>{faq.map(([q,a])=><details key={q}><summary>{q}<ChevronDown/></summary><p>{a}</p></details>)}</section>
 </main>
 <footer>프린트케어는 삼성전자와 별도로 운영되는 복합기 기술지원 페이지입니다.</footer>
 <dialog ref={dialog} aria-labelledby="title"><button className="close" aria-label="닫기" onClick={()=>dialog.current.close()}><X/></button>
 <h2 id="title">{mode===4?'원격지원 받기':mode===5?'상담원 지원하기':issues[mode][1]}</h2>
 <ol>{(mode===4?receiving:mode===5?giving:issues[mode][3]).map(s=><li key={s}>{s}</li>)}</ol>
 {mode===5&&<button className="copy" onClick={share}>{copy?<Check/>:<Copy/>}{copy||'고객 안내 주소 복사'}</button>}
 {mode<4?<button className="primary" onClick={()=>show(4)}>원격지원 안내 보기</button>:<a className="primary" target="_blank" rel="noreferrer" href={google}>Chrome 원격 데스크톱 열기</a>}
 </dialog></>
}
