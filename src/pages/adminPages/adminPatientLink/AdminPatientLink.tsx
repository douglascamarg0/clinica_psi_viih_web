import { useState, useEffect } from "react";
import {
  Link as LinkIcon,
  Unlink,
  AlertCircle,
  Check,
  X,
} from "lucide-react";
import {
  Container,
  Title,
  Card,
  FormGroup,
  Label,
  Select,
  InfoBox,
} from "./styles";
import { Button } from "../../../components/button/Button";
import usersService from "../../../services/users/users.service";
import psychologistsPatientsService from "../../../services/psychologistsPatients/psychologistsPatients.service";
import { showAlert } from "../../../utils/sweetAlert";
import Swal from "sweetalert2";
import { LoadingSpinner } from "../../../components/loading/LoadingSpinner";
import { BackButton } from "../../../components/backButton";

interface Patient {
  id: number;
  name: string;
  email: string;
  isLinked: boolean;
  linkId?: number;
}

export default function AdminPatientLink() {
  const [loading, setLoading] = useState(false);
  const [psychologists, setPsychologists] = useState<
    Array<{ id: number; name: string }>
  >([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPsychologist, setSelectedPsychologist] = useState<number | "">(
    ""
  );
  const [filter, setFilter] = useState<"all" | "linked" | "unlinked">("all");
  const [actionLoading, setActionLoading] = useState<number | null>(null);

  useEffect(() => {
    loadPsychologists();
  }, []);

  useEffect(() => {
    if (selectedPsychologist) {
      loadPatients();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPsychologist]);

  const loadPsychologists = async () => {
    try {
      setLoading(true);
      const psychRes = await usersService.findByRole("psicologa");
      if (psychRes.status && psychRes.data) {
        setPsychologists(
          psychRes.data.map((u: any) => ({ id: u.id, name: u.name }))
        );
      }
    } catch (error) {
      console.error("Erro ao carregar psicólogas:", error);
      showAlert.error("Erro", "Falha ao carregar lista de psicólogas.");
    } finally {
      setLoading(false);
    }
  };

  const loadPatients = async () => {
    if (!selectedPsychologist) return;

    try {
      setLoading(true);
      const [allPatientsRes, linkedRes] = await Promise.all([
        usersService.findByRole("pacient"),
        psychologistsPatientsService.findByPsychologist(
          Number(selectedPsychologist)
        ),
      ]);

      if (allPatientsRes.status && allPatientsRes.data) {
        const linkedPatientIds = new Set(
          linkedRes.data?.map((link: any) => link.patient.id) || []
        );

        const linkedMap = new Map(
          linkedRes.data?.map((link: any) => [link.patient.id, link.id]) || []
        );

        const patientsWithStatus: Patient[] = allPatientsRes.data.map(
          (p: any) => ({
            id: p.id,
            name: p.name,
            email: p.email,
            isLinked: linkedPatientIds.has(p.id),
            linkId: linkedMap.get(p.id),
          })
        );

        setPatients(patientsWithStatus);
      }
    } catch (error) {
      console.error("Erro ao carregar pacientes:", error);
      showAlert.error("Erro", "Falha ao carregar lista de pacientes.");
    } finally {
      setLoading(false);
    }
  };

const handleLink = async (patientId: number) => {
    if (!selectedPsychologist) return;

    try {
      setActionLoading(patientId);
      const result = await psychologistsPatientsService.create({
        psychologistId: Number(selectedPsychologist),
        patientId,
      });

      if (result.status) {
        showAlert.success("Sucesso", "Vínculo criado com sucesso!");
        await loadPatients(); // Reload to update status
      } else {
        showAlert.error("Erro", result.message || "Erro ao criar vínculo.");
      }
    } catch (error: any) {
      console.error("Erro ao vincular:", error);
      
      // Check if it's a "patient already linked" error
      if (error.response?.data?.requiresConfirmation) {
        const errorData = error.response.data;
        
        const result = await Swal.fire({
          title: "Paciente Já Vinculado",
          html: `
            <div style="text-align: left;">
              <p><strong>Paciente:</strong> ${errorData.existingLink.patient.name}</p>
              <p><strong>Email:</strong> ${errorData.existingLink.patient.email}</p>
              <hr style="margin: 15px 0;">
              <p><strong>Psicólogo(a) Atual:</strong> ${errorData.existingLink.psychologist.name}</p>
              <p><strong>Email:</strong> ${errorData.existingLink.psychologist.email}</p>
            </div>
          `,
          icon: "warning",
          showCancelButton: true,
          confirmButtonText: "Sim, substituir vínculo",
          cancelButtonText: "Cancelar",
          confirmButtonColor: "#3085d6",
          cancelButtonColor: "#d33",
        });

        if (result.isConfirmed) {
          try {
            const replaceResult = await psychologistsPatientsService.replaceLink(
              {
                psychologistId: Number(selectedPsychologist),
                patientId,
              },
              errorData.existingLink.id
            );

            if (replaceResult.status) {
              showAlert.success("Sucesso", "Vínculo substituído com sucesso!");
              await loadPatients(); // Reload to update status
            } else {
              showAlert.error("Erro", replaceResult.message || "Erro ao substituir vínculo.");
            }
          } catch (replaceError: any) {
            console.error("Erro ao substituir vínculo:", replaceError);
            showAlert.error(
              "Erro",
              replaceError.response?.data?.message || "Falha ao substituir vínculo."
            );
          }
        }
      } else {
        showAlert.error(
          "Erro",
          error.response?.data?.message || "Falha na requisição."
        );
      }
    } finally {
      setActionLoading(null);
    }
  };

  const handleUnlink = async (linkId: number, patientName: string) => {
    const result = await Swal.fire({
      title: "Confirmar",
      text: `Deseja realmente desvincular ${patientName}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Sim, desvincular",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#d33",
    });

    if (!result.isConfirmed) return;

    try {
      setActionLoading(linkId);
      const result = await psychologistsPatientsService.remove(linkId);

      if (result.status) {
        showAlert.success("Sucesso", "Vínculo removido com sucesso!");
        await loadPatients(); // Reload to update status
      } else {
        showAlert.error("Erro", result.message || "Erro ao remover vínculo.");
      }
    } catch (error: any) {
      console.error("Erro ao desvincular:", error);
      showAlert.error(
        "Erro",
        error.response?.data?.message || "Falha na requisição."
      );
    } finally {
      setActionLoading(null);
    }
  };

  const filteredPatients = patients.filter((p) => {
    if (filter === "linked") return p.isLinked;
    if (filter === "unlinked") return !p.isLinked;
    return true;
  });

  return (
    <Container>
      <BackButton />

      <Title>Gerenciar Vínculos Paciente-Psicóloga</Title>

      <Card>
        <InfoBox>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "8px",
              fontWeight: "bold",
            }}
          >
            <AlertCircle size={18} /> Importante
          </div>
          Selecione uma psicóloga para visualizar e gerenciar seus vínculos com
          pacientes.
        </InfoBox>

        <FormGroup>
          <Label htmlFor="psychologist">Psicóloga</Label>
          <Select
            id="psychologist"
            value={selectedPsychologist}
            onChange={(e) =>
              setSelectedPsychologist(Number(e.target.value) || "")
            }
          >
            <option value="">Selecione uma psicóloga...</option>
            {psychologists.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </Select>
        </FormGroup>

        {selectedPsychologist && (
          <>
            <div
              style={{
                display: "flex",
                gap: "10px",
                marginTop: "20px",
                marginBottom: "15px",
              }}
            >
              <Button
                variant={filter === "all" ? "primary" : "outline"}
                onClick={() => setFilter("all")}
                style={{ flex: 1 }}
              >
                Todos ({patients.length})
              </Button>
              <Button
                variant={filter === "linked" ? "primary" : "outline"}
                onClick={() => setFilter("linked")}
                style={{ flex: 1 }}
              >
                <Check size={16} style={{ marginRight: "4px" }} />
                Vinculados ({patients.filter((p) => p.isLinked).length})
              </Button>
              <Button
                variant={filter === "unlinked" ? "primary" : "outline"}
                onClick={() => setFilter("unlinked")}
                style={{ flex: 1 }}
              >
                <X size={16} style={{ marginRight: "4px" }} />
                Não Vinculados ({patients.filter((p) => !p.isLinked).length})
              </Button>
            </div>

            {loading ? (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  padding: "40px",
                }}
              >
                <LoadingSpinner />
              </div>
            ) : filteredPatients.length === 0 ? (
              <div
                style={{ textAlign: "center", padding: "40px", color: "#999" }}
              >
                Nenhum paciente encontrado.
              </div>
            ) : (
              <div style={{ marginTop: "20px" }}>
                {filteredPatients.map((patient) => (
                  <div
                    key={patient.id}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "12px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: "600", marginBottom: "4px" }}>
                        {patient.name}
                      </div>
                      <div style={{ fontSize: "0.85rem", color: "#666" }}>
                        {patient.email}
                      </div>
                    </div>
                    <div>
                      {patient.isLinked ? (
                        <Button
                          variant="outline"
                          onClick={() =>
                            handleUnlink(patient.linkId!, patient.name)
                          }
                          disabled={actionLoading === patient.linkId}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          {actionLoading === patient.linkId ? (
                            <LoadingSpinner size="16px" />
                          ) : (
                            <>
                              <Unlink size={16} />
                              Desvincular
                            </>
                          )}
                        </Button>
                      ) : (
                        <Button
                          onClick={() => handleLink(patient.id)}
                          disabled={actionLoading === patient.id}
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "6px",
                          }}
                        >
                          {actionLoading === patient.id ? (
                            <LoadingSpinner size="16px" color="#fff" />
                          ) : (
                            <>
                              <LinkIcon size={16} />
                              Vincular
                            </>
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </Card>
    </Container>
  );
}
