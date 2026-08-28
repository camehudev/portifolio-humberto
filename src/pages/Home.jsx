import "../components/Home.css";
import banner_desktop from './../assets/banner-destop.jpg'
import banner_mobile from './../assets/banner-mobile.jpg'
import sobre_mim from './../assets/sobre-mim.png'
import conhecimentos from './../assets/conhecimentos.png'
import conhecimentos_icones from './../assets/conhecimentos-icones.png'
import saldo_livre from './../assets/saldo_livre.png'
import projetos from './../assets/projetos.png'
import { Card } from 'primereact/card';
import { Button } from 'primereact/button';
import logo_portifolio from './../assets/logo-portifolio.png'
        
        


const Home = () => {
  return (
    <div  className="home">
       <div className="flex w-full">
            <img 
              src={banner_desktop} 
              srcSet={banner_desktop}
              sizes="(max-width:768px) 100w, 1440w"
              alt="Banner Principal" 
              className="w-full md:w-8 lg:w-full h-auto object-cover" 
            />
      </div>
      <div className="flex flex-column justify-content-center  p-2" style={{background:'#fff'}}>     
         

          <div className="flex justify-content-center w-35rem">
            <div className="flex flex-column text-center">
              <div className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold">
                  Carlos Humberto
                </div>
              <div className="text-1xl sm:text-2xl md:text-3xl lg:text-4xl">Desenvolvedor Full Stack</div>
            </div>
          </div>
            <div className="flex justify-content-center gap-6 flex-wrap p-4 ">
              <div className="card shadow-3 p-2 w-7rem">
                <label className="flex align-items-center">
                  <i className="pi pi-linkedin" style={{ fontSize: '1.5rem',color: '#226EAD'}}></i>
                  <span style={{ fontSize: '1rem',color: '#226EAD'}}>&nbsp;Linkedin</span>
                </label>         
              </div>
              <div className="card shadow-3 p-2 w-7rem">
                <label className="flex align-items-center">
                  <i className="pi pi-google" style={{ fontSize: '1.5rem',color: '#226EAD' }}></i>
                  <span style={{ fontSize: '1rem',color: '#226EAD'}}>&nbsp;Gmail</span>
                </label>         
              </div>
              <div className="card shadow-3 p-2 w-7rem">
                <label className="flex  align-items-center">
                  <i className="pi pi-github" style={{ fontSize: '1.5rem',color: '#226EAD' }}></i>
                  <span style={{ fontSize: '1rem',color: '#226EAD'}}>&nbsp;Github</span>
                </label>         
              </div>
              <div className="card shadow-3 p-2 w-7rem">
                <label className="flex justify-content-center align-items-center">
                  <i className="pi pi-send" style={{ fontSize: '1.5rem',color: '#226EAD' }}></i>
                  <span style={{ fontSize: '1rem',color: '#226EAD'}}>&nbsp;Whatsapp</span>
                </label>         
              </div>    
            </div>

              <div className="flex p-2 justify-content-center text-center text-3xl font-italic">
                <p>Desenvolvendo o futuro de grandes ideias</p>
              </div>

              <div className="flex justify-content-center">
                <img 
                  src={sobre_mim} 
                  alt="Foto de Perfil" 
                  className="
                    w-full          /* Ocupa 100% da largura em mobile */
                    sm:w-8         /* 83.3% da largura em telas pequenas */
                    md:w-8          /* 66.6% da largura em tablets */
                    lg:w-8          /* 50% da largura em desktops */
                    xl:w-10         /* 33.3% da largura em telas muito grandes */
                    h-auto          /* Mantém a proporção original da imagem */                   
                    object-cover    /* Garante que a imagem não distorça ao preencher o espaço */
                  " 
                />
              </div>

              <div className="flex flex-column justify-content-center p-3">           

              <div className="flex">
              <div className="flex flex-column w-37.5rem">
                <p className="">
                  Desenvolvedor Full Stack com mais de 3 anos de experiência, 
                  graduado em Análise e Desenvolvimento de Sistemas e pós-graduado
                  em Desenvolvimento Front-End e pós graduação em Inteligência Artificial e 
                  Machine Learning e ampliando minha atuação com tecnologias emergentes e 
                  sistemas inteligentes como Machine Learning, Deep Learning e IA Generativa    
                </p>   

                <p className="">
                  Tenho sólida experiência na construção de interfaces responsivas e 
                  adaptativas utilizando HTML, CSS, JavaScript e TypeScript. 
                  Atuo com os principais frameworks do mercado, como Angular, 
                  VUE e FastAPI, além de conhecimento em bancos de dados relacionais 
                  como SQL Server, MySQL, PostgreSQL e Oracle. 
                </p> 

                <p className="">
                  Familiarizado com metodologias ágeis (Scrum, Kanban, SAFe), versionamento 
                  com Git e plataformas como GitHub, GitLab, Vercel e Heroku, além de práticas 
                  de CI/CD para integração e entrega contínuas.
                </p>  

                <p className="">
                  Busco constantemente aprimorar minhas habilidades técnicas e analíticas, 
                  com foco em entregar soluções eficientes, escaláveis e alinhadas às 
                  tendências do mercado. Tenho como pontos fortes a boa comunicação, 
                  organização, e gestão de tempo, colaborando ativamente para o sucesso 
                  dos projetos em equipe.
                </p>   

              </div>
            </div>
            </div>

            <div className="flex justify-content-center p-2 ">
                <img 
                  src={conhecimentos} 
                  alt="Foto de Perfil" 
                  className="
                    w-full          /* Ocupa 100% da largura em mobile */
                    sm:w-10         /* 83.3% da largura em telas pequenas */
                    md:w-10         /* 66.6% da largura em tablets */
                    lg:w-10         /* 50% da largura em desktops */
                    xl:w-10         /* 33.3% da largura em telas muito grandes */
                    h-auto          /* Mantém a proporção original da imagem */                   
                    object-cover    /* Garante que a imagem não distorça ao preencher o espaço */
                  " 
                />
              </div>

              <div className="flex justify-content-center">
                <img 
                  src={conhecimentos_icones} 
                  alt="Foto de Perfil" 
                  className="
                    w-full          /* Ocupa 100% da largura em mobile */
                    sm:w-8         /* 83.3% da largura em telas pequenas */
                    md:w-8          /* 66.6% da largura em tablets */
                    lg:w-8          /* 50% da largura em desktops */
                    xl:w-10         /* 33.3% da largura em telas muito grandes */
                    h-auto          /* Mantém a proporção original da imagem */                   
                    object-cover    /* Garante que a imagem não distorça ao preencher o espaço */
                  " 
                />
              </div>

              <div className="flex justify-content-center mt-6 mb-4">
                <img 
                  src={projetos} 
                  alt="Foto de Perfil" 
                  className="
                    w-full          /* Ocupa 100% da largura em mobile */
                    sm:w-8         /* 83.3% da largura em telas pequenas */
                    md:w-8          /* 66.6% da largura em tablets */
                    lg:w-8          /* 50% da largura em desktops */
                    xl:w-10         /* 33.3% da largura em telas muito grandes */
                    h-auto          /* Mantém a proporção original da imagem */                   
                    object-cover    /* Garante que a imagem não distorça ao preencher o espaço */
                  " 
                />
              </div>

              <div className="flex flex-wrap p-4 justify-content-center align-items-stretch gap-4">
                  
                  {/* Card 1: Saldo Livre */}
                  <div className="w-full md:w-5 lg:w-4 flex">
                    <Card 
                      className="
                        w-full 
                        flex flex-column justify-content-between 
                        surface-card 
                        border-round-xl 
                        border-0 surface-border 
                        shadow-4
                        transition-all 
                        transition-duration-200 
                        hover:shadow-4
                        hover:border-primary
                      "
                    >
                      <img 
                          src={saldo_livre} 
                          alt="Foto de Perfil" 
                          className="
                            mb-3
                            w-full          /* Ocupa 100% da largura em mobile */
                            sm:w-8         /* 83.3% da largura em telas pequenas */
                            md:w-8          /* 66.6% da largura em tablets */
                            lg:w-8          /* 50% da largura em desktops */
                            xl:w-10         /* 33.3% da largura em telas muito grandes */
                            h-auto          /* Mantém a proporção original da imagem */                   
                            object-cover    /* Garante que a imagem não distorça ao preencher o espaço */
                          " 
                        />
                      <div>
                        <p className="m-0 text-600 line-height-3">
                          Sistema para gastos pessoais desenvolvido para controle financeiro eficiente.
                        </p>
                      </div>
                      <div className="flex justify-content-center pt-4">                         
                        <Button 
                            label="Veja mais detalhes" 
                            size="small" 
                            style={{border:'none'}}
                            severity="info" 
                            outlined 
                            onClick={() => {
                              // Substitua pela URL do seu projeto real
                              window.open('https://ui-resgistro-gasto.vercel.app/login', '_blank', 'noopener,noreferrer');
                            }}
                          />
                      </div>
                    </Card>
                  </div>

                  {/* Card 2: Portfólio */}
                  <div className="w-full md:w-5 lg:w-4 flex">
                    <Card                       
                      className="                       
                        w-full 
                        flex flex-column justify-content-between 
                        surface-card 
                        border-round-xl 
                        border-0 surface-border 
                        shadow-4 
                        transition-all 
                        transition-duration-200 
                        hover:shadow-4 
                        hover:border-primary
                      "
                    >

                      <div className="flex justify-content-center mb-2">
                          <img 
                            src={logo_portifolio} 
                            alt="Foto de Perfil" 
                            className="
                              w-full          /* Ocupa 100% da largura em mobile */
                              sm:w-8         /* 83.3% da largura em telas pequenas */
                              md:w-8          /* 66.6% da largura em tablets */
                              lg:w-8          /* 50% da largura em desktops */
                              xl:w-10         /* 33.3% da largura em telas muito grandes */
                              h-auto          /* Mantém a proporção original da imagem */                   
                              object-cover    /* Garante que a imagem não distorça ao preencher o espaço */
                            " 
                          />
                        </div>
                      <div>
                        <p className="m-0 text-600 line-height-3">
                          Meu próprio portfólio construído utilizando React 18 e PrimeFlex.
                        </p>
                      </div>
                      <div className="flex justify-content-center pt-4"> 
                        <Button 
                            label="Veja mais detalhes" 
                            size="small" 
                            style={{border:'none'}}
                            severity="info" 
                            outlined 
                            onClick={() => {
                              // Substitua pela URL do seu projeto real
                              window.open('https://portifolio-humberto-five.vercel.app/', '_blank', 'noopener,noreferrer');
                            }}
                          />
                      </div>
                    </Card>
                  </div>

                </div>

              

            
        
      </div>
      <footer className="w-full justify-content-center align-itens-center text-center text-bold p-2" style={{background:'#226EAD', color:'#fff'}}>
              <span className="p-3">Bem vindo! </span>

      </footer>

    </div>
  )
}

export default Home